import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft, Printer, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import ThemeToggle from './theme-toggle';
import { PAPER_FINEPRINT, PaperIssue } from './paper-issue';
import PaperOrderForm, { type PaperOrder } from './paper-order';
import type { Shop, ShopTarget } from '../lib/shop/shopRenderer';

// The bookshop as a room to walk round. This file is the page around the 3D
// view: it starts the room once the browser is ready, hands it the pointer,
// the keys and the touch pad, and names whatever is pointed at. Printing goes
// order slip first: pick a topic and a language, press Done, watch the printer
// feed it out, then read it over the room. The room itself is built in
// lib/shop/shopRenderer.ts, which loads only in the browser.

/** What the caption says about each thing. The words are from the David Prize application. */
const PLACES: { id: ShopTarget; name: string; text: string }[] = [
  { id: 'printer', name: 'The printer', text: 'Name a topic and it prints your pocket paper on the spot.' },
  { id: 'books', name: 'Used books', text: 'Used books on the shelves, and the day’s papers on the table.' },
  { id: 'clothes', name: 'Vintage clothes', text: 'You come in for the vintage clothes, used books and cheap coffee.' },
  { id: 'coffee', name: 'Cheap coffee', text: 'Once a month, everyone goes through the latest votes over coffee.' },
  { id: 'stage', name: 'The stage', text: 'A small stage for author nights. Once a month a writer reads.' },
  { id: 'art', name: 'Art on the walls', text: 'For the artists who show their work. These pictures are stand-ins made for this page.' },
];

const MOVEMENT_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
// How far a press may wander and still be a tap, with a mouse and with a finger, and how long it may last.
const TAP_SLOP = { mouse: 5, touch: 10 };
const TAP_MS = 500;
const PAD_RADIUS = 34;
/** How long to wait for the site's fonts before painting the signs without them. */
const FONT_WAIT_MS = 2500;

const ShopRoom = () => {
  const { resolvedTheme } = useTheme();
  const viewRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shopRef = useRef<Shop | null>(null);
  const dragRef = useRef<{ id: number; x: number; y: number; startX: number; startY: number; startedAt: number; moved: boolean } | null>(null);
  const keysRef = useRef(new Set<string>());
  const padRef = useRef({ id: -1, forward: 0, strafe: 0 });
  const knobRef = useRef<HTMLSpanElement>(null);
  const printButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const paperTimerRef = useRef(0);

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [contextVersion, setContextVersion] = useState(0);
  const [touch, setTouch] = useState(false);
  const [hovered, setHovered] = useState<ShopTarget | null>(null);
  // The thing last walked up to stays named until the visitor moves on.
  const [viewing, setViewing] = useState<ShopTarget | null>(null);
  const [dragging, setDragging] = useState(false);
  // The order slip, the last thing ordered, and the paper that came out of the printer.
  const [ordering, setOrdering] = useState(false);
  const [order, setOrder] = useState<PaperOrder>({ topic: 'housing', language: 'en' });
  const [printing, setPrinting] = useState(false);
  const [printed, setPrinted] = useState<PaperOrder | null>(null);
  const dialogOpen = ordering || printed !== null;
  const dialogOpenRef = useRef(false);
  dialogOpenRef.current = dialogOpen;
  const darkRef = useRef(false);
  darkRef.current = resolvedTheme === 'dark';

  // Build the room once the fonts for its signs are in.
  useEffect(() => {
    const view = viewRef.current;
    const canvas = canvasRef.current;
    if (!view || !canvas) return undefined;

    let cancelled = false;
    let contextLost = false;
    let shop: Shop | undefined;
    let frame = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const tick = (now: number) => {
      frame = 0;
      if (cancelled || !shop || contextLost) return;
      shop.render(now);
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame && !cancelled && shop && !contextLost && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const bounds = view.getBoundingClientRect();
      shop?.resize(bounds.width, bounds.height);
    };
    const syncMotion = () => shop?.setReducedMotion(reducedMotion.matches);
    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      setReady(false);
    };
    // A lost graphics context cannot be picked back up: build the room again.
    const onContextRestored = () => setContextVersion((version) => version + 1);

    const observer = new ResizeObserver(resize);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);
    document.addEventListener('visibilitychange', start);
    reducedMotion.addEventListener('change', syncMotion);

    const fonts = Promise.all(["900 64px 'Playfair Display'", "italic 700 64px 'Playfair Display'", "500 32px 'DM Mono'", "italic 500 32px 'Newsreader'"].map((font) => document.fonts.load(font)));
    const waited = new Promise((resolve) => window.setTimeout(resolve, FONT_WAIT_MS));
    void Promise.race([fonts, waited])
      .catch(() => undefined)
      .then(() => import('../lib/shop/shopRenderer'))
      .then(({ createShop }) => {
        if (cancelled) return;
        shop = createShop(canvas);
        shopRef.current = shop;
        shop.setAppearance({ dark: darkRef.current });
        syncMotion();
        observer.observe(view);
        resize();
        // Draw one frame before showing the room, so it never appears empty.
        shop.render(performance.now());
        setFailed(false);
        setReady(true);
        start();
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      document.removeEventListener('visibilitychange', start);
      reducedMotion.removeEventListener('change', syncMotion);
      shopRef.current = null;
      const retired = shop;
      retired?.dispose();
      // Hand the graphics context back at once if the page is being left.
      queueMicrotask(() => {
        if (!canvas.isConnected) retired?.releaseContext();
      });
    };
  }, [contextVersion]);

  // The site's dark mode is the shop after hours.
  useEffect(() => {
    shopRef.current?.setAppearance({ dark: resolvedTheme === 'dark' });
  }, [resolvedTheme]);

  useEffect(() => {
    setTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  // ── Walking: W A S D or the arrow keys, Q and E to turn, Shift to run, and a pad on a touch screen ──
  const pushInput = useCallback(() => {
    const keys = keysRef.current;
    const pad = padRef.current;
    const held = (...codes: string[]) => (codes.some((code) => keys.has(code)) ? 1 : 0);
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));
    const forward = clamp(held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') + pad.forward);
    const strafe = clamp(held('KeyD') - held('KeyA') + pad.strafe);
    shopRef.current?.setInput({ forward, strafe, turn: held('ArrowLeft', 'KeyQ') - held('ArrowRight', 'KeyE'), run: keys.has('ShiftLeft') || keys.has('ShiftRight') });
    if (forward || strafe) setViewing(null);
  }, []);

  useEffect(() => {
    const keys = keysRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || !MOVEMENT_KEYS.has(event.code)) return;
      // While the slip or the paper is open, or in a form field, the keys are for reading and choosing.
      if (dialogOpenRef.current) return;
      if ((event.target as Element | null)?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (event.code.startsWith('Arrow')) event.preventDefault();
      keys.add(event.code);
      pushInput();
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (keys.delete(event.code)) pushInput();
    };
    const onBlur = () => {
      keys.clear();
      pushInput();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      keys.clear();
    };
  }, [pushInput]);

  // Scrolling glides forward and back, sideways scrolling turns, and a pinch walks in.
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return undefined;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      shopRef.current?.wheel(event);
      setViewing(null);
    };
    view.addEventListener('wheel', onWheel, { passive: false });
    return () => view.removeEventListener('wheel', onWheel);
  }, []);

  const movePad = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pad = padRef.current;
    if (pad.id !== event.pointerId) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    let x = event.clientX - (bounds.left + bounds.width / 2);
    let y = event.clientY - (bounds.top + bounds.height / 2);
    const length = Math.hypot(x, y);
    if (length > PAD_RADIUS) {
      x = (x / length) * PAD_RADIUS;
      y = (y / length) * PAD_RADIUS;
    }
    if (knobRef.current) knobRef.current.style.transform = `translate(${x}px, ${y}px)`;
    // A small dead zone keeps a resting thumb from drifting.
    const deadZone = (value: number) => (Math.abs(value) < 0.12 ? 0 : value);
    pad.forward = deadZone(-y / PAD_RADIUS);
    pad.strafe = deadZone(x / PAD_RADIUS);
    pushInput();
  };
  const releasePad = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (padRef.current.id !== event.pointerId) return;
    padRef.current = { id: -1, forward: 0, strafe: 0 };
    if (knobRef.current) knobRef.current.style.transform = '';
    pushInput();
  };

  // ── Printing: the order slip, then the printer, then the paper ──
  /** Hand over the order slip, and head for the counter while it is filled in. */
  const openOrder = useCallback(() => {
    window.clearTimeout(paperTimerRef.current);
    setPrinted(null);
    setOrdering(true);
    shopRef.current?.visit('printer');
    setViewing('printer');
  }, []);

  const cancelOrder = useCallback(() => {
    setOrdering(false);
    printButtonRef.current?.focus();
  }, []);

  /** Done: print the paper in front of the visitor, give them a moment to see it come out, then open it. */
  const placeOrder = useCallback(async (next: PaperOrder) => {
    setOrdering(false);
    setOrder(next);
    const shop = shopRef.current;
    if (!shop) {
      // Without the room there is still the paper.
      setPrinted(next);
      return;
    }
    shop.visit('printer');
    setViewing('printer');
    setPrinting(true);
    await shop.print(next.topic, next.language);
    setPrinting(false);
    const pause = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1200;
    paperTimerRef.current = window.setTimeout(() => setPrinted(next), pause);
  }, []);

  useEffect(() => () => window.clearTimeout(paperTimerRef.current), []);

  const closePaper = useCallback(() => {
    setPrinted(null);
    printButtonRef.current?.focus();
  }, []);

  // The slip and the paper are dialogs: each takes the focus, keeps it, and gives it back on Escape.
  useEffect(() => {
    if (!dialogOpen) return undefined;
    keysRef.current.clear();
    pushInput();
    const dialog = dialogRef.current;
    (dialog?.querySelector<HTMLElement>('input:checked') ?? closeRef.current)?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (ordering) cancelOrder();
        else closePaper();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      // Only the chosen radio in each group can be tabbed to.
      const stops = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button, select, input:checked')).filter((element) => !element.hasAttribute('disabled'));
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [dialogOpen, ordering, cancelOrder, closePaper, pushInput]);

  // ── Pointing: a drag grabs the room and turns it; a tap walks up to a thing or across the floor ──
  const toView = (event: { clientX: number; clientY: number }, element: Element) => {
    const bounds = element.getBoundingClientRect();
    return [((event.clientX - bounds.left) / bounds.width) * 2 - 1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1] as const;
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, startedAt: performance.now(), moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const shop = shopRef.current;
    if (!shop) return;
    const drag = dragRef.current;
    if (drag && drag.id === event.pointerId) {
      const slop = event.pointerType === 'mouse' ? TAP_SLOP.mouse : TAP_SLOP.touch;
      if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) >= slop) {
        drag.moved = true;
        shop.clearHover();
        setHovered(null);
        setDragging(true);
      }
      if (drag.moved) shop.look(event.clientX - drag.x, event.clientY - drag.y);
      drag.x = event.clientX;
      drag.y = event.clientY;
      return;
    }
    // A finger has no hover: it would only name whatever was last touched.
    if (event.pointerType !== 'mouse') return;
    setHovered(shop.hover(...toView(event, event.currentTarget)));
  };
  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    const shop = shopRef.current;
    if (!shop || drag.moved || performance.now() - drag.startedAt > TAP_MS) return;
    const tapped = shop.tap(...toView(event, event.currentTarget));
    if (tapped === 'printer') openOrder();
    else setViewing(tapped === 'floor' ? null : tapped);
  };
  const onPointerLeave = () => {
    shopRef.current?.clearHover();
    setHovered(null);
  };

  const visit = (target: ShopTarget) => {
    shopRef.current?.visit(target);
    setViewing(target);
  };

  const named = PLACES.find((place) => place.id === (hovered ?? viewing));

  return (
    <div className="shop-stage">
      <div
        ref={viewRef}
        className="shop-view"
        data-pointing={hovered ? '' : undefined}
        data-dragging={dragging ? '' : undefined}
        role="img"
        aria-label="A 3D view of the bookshop: shelves of used books on the left, a rail of vintage clothes on the right, art on the walls, a small stage in the far corner, and a counter across the back with a coffee machine and the printer."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
      >
        <canvas ref={canvasRef} className="shop-canvas" data-ready={ready ? '' : undefined} />
      </div>

      {!ready && !failed && <p className="shop-loader" role="status">Opening the shop…</p>}
      {failed && (
        <div className="shop-loader shop-loader--failed" role="alert">
          <p>This room needs 3D graphics, which this browser has turned off or cannot run.</p>
          <p>The paper still prints: use the button below.</p>
        </div>
      )}

      <header className="shop-top">
        <Link href="/"><a className="shop-back"><ArrowLeft size={14} /> Back to the paper</a></Link>
        <h1 className="shop-title">The bookshop</h1>
        <ThemeToggle />
      </header>

      <div className="shop-bottom">
        <p className="shop-caption" aria-live="polite">
          {named ? (
            <><b>{named.name}</b>{named.text}</>
          ) : (
            <><b>Look round</b>{touch ? 'Drag to look. Use the pad to walk. Tap a thing to walk up to it.' : 'Drag to look. W A S D or the arrow keys to walk. Click a thing to walk up to it.'}</>
          )}
        </p>
        <nav className="shop-places" aria-label="Walk to">
          {PLACES.filter((place) => place.id !== 'printer').map((place) => (
            <button key={place.id} type="button" onClick={() => visit(place.id)} aria-pressed={viewing === place.id} disabled={!ready}>{place.name}</button>
          ))}
          <button ref={printButtonRef} type="button" className="shop-print" onClick={openOrder} disabled={printing}>
            <Printer size={14} /> {printing ? 'Printing…' : 'Print a paper'}
          </button>
        </nav>
      </div>

      {touch && ready && (
        <div
          className="walk-pad"
          aria-hidden="true"
          onPointerDown={(event) => {
            padRef.current.id = event.pointerId;
            event.currentTarget.setPointerCapture(event.pointerId);
            movePad(event);
          }}
          onPointerMove={movePad}
          onPointerUp={releasePad}
          onPointerCancel={releasePad}
        >
          <span ref={knobRef} className="walk-pad-knob" />
        </div>
      )}

      {ordering && (
        <div className="shop-paper" onClick={(event) => { if (event.target === event.currentTarget) cancelOrder(); }}>
          <div ref={dialogRef} className="feature-card paper shop-paper-sheet shop-order-sheet" role="dialog" aria-modal="true" aria-label="Order a paper">
            <PaperOrderForm initial={order} onDone={(next) => void placeOrder(next)} onCancel={cancelOrder} cancelRef={closeRef} />
          </div>
        </div>
      )}

      {printed && (
        <div className="shop-paper" onClick={(event) => { if (event.target === event.currentTarget) closePaper(); }}>
          <div ref={dialogRef} className="feature-card paper shop-paper-sheet" role="dialog" aria-modal="true" aria-label="Your pocket paper">
            <button ref={closeRef} type="button" className="shop-paper-close" onClick={closePaper} aria-label="Put the paper down"><X size={16} /></button>
            <PaperIssue topic={printed.topic} language={printed.language} />
            <p className="paper-fineprint">{PAPER_FINEPRINT}</p>
            <button type="button" className="shop-order-done shop-print-again" onClick={openOrder}><Printer size={14} /> Print another</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopRoom;
