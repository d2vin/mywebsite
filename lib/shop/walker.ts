import * as THREE from 'three';

// How a visitor walks the room. Held keys or a touch pad walk and turn, with
// Shift to run; a drag grabs the world and turns it; a scroll glides forward
// and back and turns; a tap on the floor walks to the spot. The room keeps one
// of these, hands it its input, and each frame asks it where the camera is.
// It is the walk from the rooms on any.clothing, a little slower to suit a
// smaller room, and still at full speed on a machine that draws slowly.

/** Held movement, each from -1 to 1: keys, or a touch pad. */
export type WalkInput = { forward: number; strafe: number; turn: number; run: boolean };

const WALK_SPEED = 2.6;
const RUN_SPEED = 4.8;
/** How fast the view catches up with a look, and with a turn toward something walked up to. */
const LOOK_TURN_RATE = 18;
const GUIDED_TURN_RATE = 2.2;
/** How fast held keys turn, in radians a second. */
const KEY_TURN = 1.9;

function approach(value: number, target: number, rate: number, delta: number) {
  const next = value + (target - value) * (1 - Math.exp(-rate * delta));
  return Math.abs(target - next) < 0.0005 ? target : next;
}

export type Walker = ReturnType<typeof createWalker>;

export function createWalker({
  x,
  z,
  yaw: startYaw = 0,
  pitch: startPitch = 0,
  pitchRange = [-0.6, 0.6],
  constrain,
}: {
  /** Where the visitor starts, and which way they look. */
  x: number;
  z: number;
  yaw?: number;
  pitch?: number;
  /** How far down and up they can look. */
  pitchRange?: readonly [number, number];
  /** Keep a point on the floor that can be walked: move it in place. */
  constrain: (point: THREE.Vector2) => void;
}) {
  const position = new THREE.Vector2(x, z);
  const velocity = new THREE.Vector2();
  let yaw = startYaw;
  let pitch = startPitch;
  let targetYaw = startYaw;
  let targetPitch = startPitch;
  let turnRate = LOOK_TURN_RATE;
  let stride = 0;
  let bob = 0;
  const input: WalkInput = { forward: 0, strafe: 0, turn: 0, run: false };
  // A walk the room is leading: to a tapped spot, or up to something.
  let guide: { x: number; z: number; best: number; stalled: number; looking: boolean } | null = null;

  return {
    /** Where they stand (x, and z as y), to read. */
    position,
    get yaw() {
      return yaw;
    },
    get pitch() {
      return pitch;
    },
    /** How far the eye rises and falls with their step right now. */
    get bob() {
      return bob;
    },
    /** True while the room is still leading them somewhere. */
    get guided() {
      return guide !== null;
    },
    /** Held movement from keys or the touch pad; any of it takes over from a led walk. */
    setInput(next: WalkInput) {
      Object.assign(input, next);
      if (input.forward || input.strafe || input.turn) guide = null;
      if (input.turn) turnRate = LOOK_TURN_RATE;
    },
    /** Turn the view by a drag of this many pixels, in a view this tall; dragging grabs the world. */
    look(dx: number, dy: number, viewHeight: number) {
      targetYaw += (dx / viewHeight) * 1.6;
      targetPitch = THREE.MathUtils.clamp(targetPitch + (dy / viewHeight) * 1.2, pitchRange[0], pitchRange[1]);
      turnRate = LOOK_TURN_RATE;
      // Looking away gives up on something being walked up to, not on a walk across the floor.
      if (guide?.looking) guide = null;
    },
    /** Glide from a scroll or pinch: forward in meters a second of speed, turn in radians. */
    nudge(forward: number, turn: number) {
      guide = null;
      targetYaw += turn;
      turnRate = LOOK_TURN_RATE;
      velocity.x += -Math.sin(yaw) * forward;
      velocity.y += -Math.cos(yaw) * forward;
      if (velocity.length() > RUN_SPEED) velocity.setLength(RUN_SPEED);
    },
    /** Walk to a spot on the floor, looking wherever they like on the way. */
    walkTo(toX: number, toZ: number) {
      const point = new THREE.Vector2(toX, toZ);
      constrain(point);
      guide = { x: point.x, z: point.y, best: Infinity, stalled: 0, looking: false };
    },
    /** Walk up to something, turning gently to face it. */
    walkUpTo(toX: number, toZ: number, facing: number, looking: number) {
      const point = new THREE.Vector2(toX, toZ);
      constrain(point);
      guide = { x: point.x, z: point.y, best: Infinity, stalled: 0, looking: true };
      targetYaw = yaw + Math.atan2(Math.sin(facing - yaw), Math.cos(facing - yaw));
      targetPitch = THREE.MathUtils.clamp(looking, pitchRange[0], pitchRange[1]);
      turnRate = GUIDED_TURN_RATE;
    },
    /** Advance the walk by `delta` seconds; `steady` drops the rhythm of their step. */
    update(delta: number, steady: boolean) {
      const step = Math.min(Math.max(delta, 0), 0.1);
      if (input.turn) targetYaw += input.turn * KEY_TURN * step;
      let desiredX = 0;
      let desiredZ = 0;
      let rate = 5;
      if (guide) {
        const toX = guide.x - position.x;
        const toZ = guide.z - position.y;
        const remaining = Math.hypot(toX, toZ);
        // Give up on a walk that is blocked instead of pushing forever.
        if (remaining < guide.best - 0.02) {
          guide.best = remaining;
          guide.stalled = 0;
        } else {
          guide.stalled += step;
        }
        if (remaining < 0.03 || guide.stalled > 1) {
          guide = null;
        } else {
          const speed = Math.min(WALK_SPEED, remaining * 1.6);
          desiredX = (toX / remaining) * speed;
          desiredZ = (toZ / remaining) * speed;
          rate = 3;
        }
      } else {
        let forward = input.forward;
        let strafe = input.strafe;
        const amount = Math.hypot(forward, strafe);
        if (amount > 1) {
          forward /= amount;
          strafe /= amount;
        }
        const speed = input.run ? RUN_SPEED : WALK_SPEED;
        const sin = Math.sin(yaw);
        const cos = Math.cos(yaw);
        desiredX = (-sin * forward + cos * strafe) * speed;
        desiredZ = (-cos * forward - sin * strafe) * speed;
        if (amount > 0.01) rate = 7;
      }
      velocity.x = approach(velocity.x, desiredX, rate, step);
      velocity.y = approach(velocity.y, desiredZ, rate, step);
      position.addScaledVector(velocity, step);
      // Against a wall or a counter, the push into it is lost rather than stored up.
      const before = position.clone();
      constrain(position);
      if (position.x !== before.x) velocity.x = 0;
      if (position.y !== before.y) velocity.y = 0;

      yaw = approach(yaw, targetYaw, turnRate, step);
      pitch = approach(pitch, targetPitch, turnRate, step);
      const speed = velocity.length();
      if (steady) {
        bob = 0;
      } else {
        // A faint step rhythm while walking; nothing while standing.
        stride += speed * step * 3.2;
        bob = Math.sin(stride) * 0.014 * Math.min(1, speed / WALK_SPEED);
      }
    },
  };
}

/** What a scroll over the room does: scrolling glides forward and back, sideways scrolling turns, and a pinch walks in. */
export function walkByWheel(walker: Pick<Walker, 'nudge'>, event: WheelEvent, viewHeight: number) {
  const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewHeight : 1;
  const deltaX = event.deltaX * scale;
  const deltaY = event.deltaY * scale;
  if (event.ctrlKey) walker.nudge(-deltaY * 0.04, 0);
  else walker.nudge(deltaY * 0.02, -deltaX * 0.0025);
}
