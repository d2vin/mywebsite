import { ISSUES, STRINGS, formatCount, formatDate, languageOf, topicOf, type Language, type Topic } from '../pocket-paper';

// Every surface in the bookshop is painted here on a canvas: the floor, the
// walls, the rug, the art, the signs and the pocket paper itself. Nothing is
// loaded from a file. The lettering uses the site's own fonts, which the room
// waits for before it paints (see shop-room.tsx); if they never arrive, the
// browser's serif and monospace stand in. Scripts those fonts do not cover,
// such as Chinese, Bengali or Arabic, fall back to the reader's system fonts.

const HEADLINE = "'Playfair Display', Georgia, serif";
const BODY = "'Newsreader', Georgia, serif";
const MONO = "'DM Mono', ui-monospace, monospace";
const NEWSPRINT = '#f3eee1';
const INK = '#17140f';

function seeded(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Unable to paint the bookshop.');
  return { canvas, context };
}

/** Fine speckle over a whole canvas, so flat colour reads as a real surface. */
function grain(context: CanvasRenderingContext2D, width: number, height: number, amount: number, random: () => number) {
  for (let i = 0; i < amount; i++) {
    const shade = random() < 0.5 ? 255 : 0;
    context.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${0.02 + random() * 0.04})`;
    context.fillRect(random() * width, random() * height, 1 + random() * 2, 1 + random() * 2);
  }
}

/** Oak boards, each a slightly different tone, with staggered ends. */
export function plankCanvas() {
  const size = 1024;
  const { canvas, context } = makeCanvas(size, size);
  const random = seeded(11);
  const boards = 8;
  const boardWidth = size / boards;
  for (let column = 0; column < boards; column++) {
    let y = -random() * 400;
    while (y < size) {
      const length = 280 + random() * 420;
      const tone = 0.86 + random() * 0.26;
      context.fillStyle = `rgb(${Math.round(176 * tone)}, ${Math.round(132 * tone)}, ${Math.round(84 * tone)})`;
      context.fillRect(column * boardWidth, y, boardWidth, length);
      // The grain runs the length of the board.
      for (let line = 0; line < 14; line++) {
        const x = column * boardWidth + random() * boardWidth;
        context.strokeStyle = `rgba(70, 44, 20, ${0.05 + random() * 0.1})`;
        context.lineWidth = 0.6 + random() * 1.4;
        context.beginPath();
        context.moveTo(x, y);
        context.bezierCurveTo(x + (random() - 0.5) * 14, y + length * 0.3, x + (random() - 0.5) * 14, y + length * 0.7, x + (random() - 0.5) * 8, y + length);
        context.stroke();
      }
      context.fillStyle = 'rgba(40, 24, 10, 0.55)';
      context.fillRect(column * boardWidth, y + length - 2, boardWidth, 2);
      y += length;
    }
    context.fillStyle = 'rgba(40, 24, 10, 0.5)';
    context.fillRect(column * boardWidth, 0, 2, size);
  }
  return canvas;
}

/** Warm white plaster, a little uneven. */
export function plasterCanvas() {
  const { canvas, context } = makeCanvas(512, 512);
  const random = seeded(23);
  context.fillStyle = '#efe8da';
  context.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) {
    const x = random() * 512;
    const y = random() * 512;
    const radius = 30 + random() * 90;
    const patch = context.createRadialGradient(x, y, 0, x, y, radius);
    patch.addColorStop(0, `rgba(${random() < 0.5 ? '255, 252, 244' : '196, 186, 166'}, 0.045)`);
    patch.addColorStop(1, 'rgba(0, 0, 0, 0)');
    context.fillStyle = patch;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  grain(context, 512, 512, 2600, random);
  return canvas;
}

/** A soft dark oval to lay on the floor under furniture. */
export function contactShadowCanvas() {
  const { canvas, context } = makeCanvas(256, 256);
  const shade = context.createRadialGradient(128, 128, 20, 128, 128, 128);
  shade.addColorStop(0, 'rgba(0, 0, 0, 0.75)');
  shade.addColorStop(0.55, 'rgba(0, 0, 0, 0.3)');
  shade.addColorStop(1, 'rgba(0, 0, 0, 0)');
  context.fillStyle = shade;
  context.fillRect(0, 0, 256, 256);
  return canvas;
}

/** A worn rug: a deep red field, a border and a row of diamonds. */
export function rugCanvas() {
  const width = 540;
  const height = 740;
  const { canvas, context } = makeCanvas(width, height);
  const random = seeded(41);
  context.fillStyle = '#7c2f2a';
  context.fillRect(0, 0, width, height);
  context.strokeStyle = '#e2cf9f';
  context.lineWidth = 10;
  context.strokeRect(26, 26, width - 52, height - 52);
  context.strokeStyle = '#23405c';
  context.lineWidth = 16;
  context.strokeRect(52, 52, width - 104, height - 104);
  for (let row = 0; row < 5; row++) {
    const y = 150 + row * 110;
    context.fillStyle = row % 2 ? '#e2cf9f' : '#c9a14a';
    context.beginPath();
    context.moveTo(width / 2, y - 44);
    context.lineTo(width / 2 + 86, y);
    context.lineTo(width / 2, y + 44);
    context.lineTo(width / 2 - 86, y);
    context.closePath();
    context.fill();
    context.fillStyle = '#23405c';
    context.fillRect(width / 2 - 12, y - 12, 24, 24);
  }
  // Fringe at both ends, and years of feet.
  context.fillStyle = '#e2cf9f';
  for (let x = 4; x < width; x += 9) {
    context.fillRect(x, 0, 4, 14);
    context.fillRect(x, height - 14, 4, 14);
  }
  grain(context, width, height, 9000, random);
  return canvas;
}

/** Lines of grey standing in for body text too small to read. */
function greeked(context: CanvasRenderingContext2D, x: number, y: number, width: number, lines: number, random: () => number) {
  context.fillStyle = 'rgba(23, 20, 15, 0.42)';
  for (let line = 0; line < lines; line++) {
    const length = line === lines - 1 ? width * (0.4 + random() * 0.4) : width * (0.9 + random() * 0.1);
    context.fillRect(x, y + line * 13, length, 5);
  }
}

/** The front page of the pocket paper, as on the homepage: masthead, headline, and columns of text. */
export function paperCanvas() {
  const width = 512;
  const height = 716;
  const { canvas, context } = makeCanvas(width, height);
  const random = seeded(3);
  context.fillStyle = NEWSPRINT;
  context.fillRect(0, 0, width, height);
  context.fillStyle = INK;
  context.textBaseline = 'alphabetic';

  context.font = `500 11px ${MONO}`;
  context.textAlign = 'left';
  context.fillText('VOL. 1 · NO. 1', 34, 44);
  context.textAlign = 'right';
  context.fillText('BROOKLYN, N.Y.', width - 34, 44);
  context.fillRect(34, 54, width - 68, 2);

  context.textAlign = 'center';
  context.font = `900 46px ${HEADLINE}`;
  context.fillText('The Pocket Paper', width / 2, 104);
  context.fillRect(34, 120, width - 68, 2);
  context.fillRect(34, 125, width - 68, 1);

  context.textAlign = 'left';
  context.font = `800 92px ${HEADLINE}`;
  context.fillText('Congress,', 30, 226);
  context.font = `800 92px ${HEADLINE}`;
  context.fillText('on', 30, 312);
  context.font = `italic 700 92px ${HEADLINE}`;
  context.fillText('paper.', 158, 312);

  context.font = `italic 500 19px ${BODY}`;
  const deck = ['A neighborhood bookshop in Brooklyn where', 'you pick up a custom pocket newspaper of how', 'your representatives voted, in your language.'];
  deck.forEach((line, index) => context.fillText(line, 34, 356 + index * 25));
  context.fillRect(34, 428, width - 68, 2);

  const column = (width - 68 - 24) / 2;
  greeked(context, 34, 448, column, 9, random);
  greeked(context, 34 + column + 24, 448, column, 9, random);
  context.fillStyle = 'rgba(23, 20, 15, 0.3)';
  context.fillRect(34 + column + 11, 444, 1, 122);

  context.strokeStyle = INK;
  context.lineWidth = 1.5;
  const boxWidth = (width - 68 - 36) / 3;
  ['600+ votes', 'Your order', 'One paper'].forEach((label, index) => {
    const x = 34 + index * (boxWidth + 18);
    context.strokeRect(x, 590, boxWidth, 66);
    context.fillStyle = INK;
    context.font = `700 17px ${HEADLINE}`;
    context.fillText(label, x + 10, 618);
    context.fillStyle = 'rgba(23, 20, 15, 0.42)';
    context.fillRect(x + 10, 630, boxWidth - 34, 4);
    context.fillRect(x + 10, 640, boxWidth - 58, 4);
  });
  context.fillStyle = INK;
  context.fillRect(34, 676, width - 68, 1.5);
  grain(context, width, height, 3000, random);
  return canvas;
}

/** Break text into lines that fit a width: by words, or by characters for Chinese, which has no spaces. */
function wrapText(context: CanvasRenderingContext2D, text: string, maxWidth: number, byCharacter: boolean) {
  const units = byCharacter ? Array.from(text) : text.split(' ');
  const joiner = byCharacter ? '' : ' ';
  const lines: string[] = [];
  let line = '';
  for (const unit of units) {
    const next = line ? `${line}${joiner}${unit}` : unit;
    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = unit;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Draw up to `max` lines from the top down, closing with an ellipsis if the text runs over. Returns where it stopped. */
function drawLines(context: CanvasRenderingContext2D, lines: string[], x: number, y: number, lineHeight: number, max: number) {
  const shown = lines.slice(0, max);
  if (lines.length > max) shown[max - 1] = `${shown[max - 1].replace(/[\s,.;:]+$/, '')}…`;
  shown.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
  return y + (shown.length - 1) * lineHeight;
}

/**
 * The paper the printer feeds out: the reader's topic, in the reader's language. The same
 * three votes as the paper that opens over the room afterwards, set small enough to fit a sheet.
 */
export function printedSheetCanvas(topic: Topic, language: Language) {
  const width = 512;
  const height = 716;
  const { canvas, context } = makeCanvas(width, height);
  const random = seeded(9);
  const t = STRINGS[language];
  const rtl = languageOf(language).dir === 'rtl';
  const byCharacter = language === 'zh';
  // Urdu's Nastaliq script stacks tall, so its lines are set further apart and its type a little smaller.
  const tall = language === 'ur' ? 1.4 : 1;
  // Only Latin and Cyrillic have capitals and a true italic; other scripts are set upright as written.
  const cased = ['en', 'es', 'ht', 'fr', 'pl', 'ru'].includes(language);
  const caps = (text: string) => (cased ? text.toUpperCase() : text);
  const [lead, ...briefs] = ISSUES[topic];
  const left = 34;
  const right = width - 34;
  const inner = right - left;
  context.fillStyle = NEWSPRINT;
  context.fillRect(0, 0, width, height);
  context.fillStyle = INK;
  context.textBaseline = 'alphabetic';

  // The folio and the paper's name stay in English in every edition.
  context.font = `500 11px ${MONO}`;
  context.textAlign = 'left';
  context.fillText('VOL. 1 · NO. 1', left, 44);
  context.textAlign = 'right';
  context.fillText('BROOKLYN, N.Y.', right, 44);
  context.fillRect(left, 54, inner, 2);
  context.textAlign = 'center';
  context.font = `900 40px ${HEADLINE}`;
  context.fillText('The Pocket Paper', width / 2, 98);
  context.fillRect(left, 110, inner, 2);
  context.fillRect(left, 115, inner, 1);

  // From here on it is in the reader's language, right to left where the language is.
  context.direction = rtl ? 'rtl' : 'ltr';
  context.textAlign = 'start';
  const start = rtl ? right : left;
  const muted = 'rgba(23, 20, 15, 0.62)';
  context.fillStyle = muted;
  context.font = `500 15px ${BODY}`;
  context.fillText(t.paperOn, start, 146);
  context.fillStyle = INK;
  // The topic as large as it fits.
  let size = Math.round(62 / tall);
  context.font = `900 ${size}px ${HEADLINE}`;
  while (size > 30 && context.measureText(topicOf(topic).name[language]).width > inner) {
    size -= 2;
    context.font = `900 ${size}px ${HEADLINE}`;
  }
  context.fillText(topicOf(topic).name[language], start, 206);
  context.fillStyle = muted;
  context.font = `500 12px ${MONO}`;
  context.fillText(t.printedFor, start, 230);
  context.fillStyle = INK;
  context.fillRect(left, 244, inner, 2);
  context.fillRect(left, 249, inner, 1);

  const meta = (vote: typeof lead) => caps(`${vote.chamber === 'house' ? t.house : t.senate} · ${formatDate(vote.date, language)}`);
  const result = (vote: typeof lead) => `${vote.outcome === 'passed' ? t.passed : t.rejected} ${formatCount(vote.yea, language)}–${formatCount(vote.nay, language)}`;

  // The lead vote.
  context.fillStyle = muted;
  context.font = `500 12px ${MONO}`;
  context.fillText(meta(lead), start, 278);
  context.fillStyle = INK;
  context.font = `700 ${Math.round(29 / tall)}px ${HEADLINE}`;
  let y = drawLines(context, wrapText(context, lead.headline[language], inner, byCharacter), start, 314, Math.round(34 * tall), 4);
  context.font = `500 17px ${BODY}`;
  context.fillText(result(lead), start, y + 34);
  context.font = `500 12px ${MONO}`;
  const members = lead.members.map((member) => `${member.name} ${t.votes[member.vote]}`).join(' · ');
  context.fillText(`${lead.chamber === 'house' ? t.representative : t.senators}: ${members}`, start, y + 58);
  y += 78;
  context.fillRect(left, y, inner, 1.5);

  // The other two, side by side, the first on the right in a right-to-left paper.
  const gap = 22;
  const column = (inner - gap) / 2;
  briefs.forEach((vote, index) => {
    const x = rtl ? right - index * (column + gap) : left + index * (column + gap);
    context.fillStyle = muted;
    context.font = `500 11px ${MONO}`;
    drawLines(context, wrapText(context, meta(vote), column, byCharacter), x, y + 26, 14, 2);
    context.fillStyle = INK;
    context.font = `700 ${Math.round(18 / tall)}px ${HEADLINE}`;
    const end = drawLines(context, wrapText(context, vote.headline[language], column, byCharacter), x, y + 62, Math.round(22 * tall), 4);
    context.font = `500 14px ${BODY}`;
    context.fillText(result(vote), x, end + 26);
  });
  context.fillStyle = 'rgba(23, 20, 15, 0.3)';
  context.fillRect(left + column + gap / 2, y + 12, 1, 150);

  context.fillStyle = INK;
  context.fillRect(left, height - 60, inner, 1.5);
  context.textAlign = 'center';
  context.font = `${cased ? 'italic ' : ''}500 14px ${BODY}`;
  context.fillText(t.footer, width / 2, height - 34);
  grain(context, width, height, 3000, random);
  return canvas;
}

/** The sign over the counter. */
export function signCanvas() {
  const width = 1280;
  const height = 256;
  const { canvas, context } = makeCanvas(width, height);
  context.fillStyle = '#23382e';
  context.fillRect(0, 0, width, height);
  context.strokeStyle = '#e2cf9f';
  context.lineWidth = 5;
  context.strokeRect(18, 18, width - 36, height - 36);
  context.fillStyle = '#f3eee1';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = `900 118px ${HEADLINE}`;
  context.fillText('The Pocket Paper', width / 2, height / 2 - 14);
  context.font = `500 24px ${MONO}`;
  context.fillStyle = '#e2cf9f';
  context.fillText('BOOKS  ·  CLOTHES  ·  COFFEE  ·  YOUR REPS, ON PAPER', width / 2, height - 52);
  return canvas;
}

/** The chalkboard beside the counter: how to order a paper. */
export function chalkboardCanvas() {
  const width = 512;
  const height = 640;
  const { canvas, context } = makeCanvas(width, height);
  const random = seeded(57);
  context.fillStyle = '#1f2422';
  context.fillRect(0, 0, width, height);
  // Yesterday's chalk, wiped but not washed.
  for (let i = 0; i < 26; i++) {
    context.fillStyle = `rgba(240, 236, 224, ${0.012 + random() * 0.02})`;
    context.fillRect(random() * width - 60, random() * height, 160 + random() * 240, 14 + random() * 30);
  }
  context.fillStyle = 'rgba(243, 238, 225, 0.94)';
  context.textAlign = 'center';
  context.textBaseline = 'alphabetic';
  context.font = `900 54px ${HEADLINE}`;
  context.fillText('Name a topic', width / 2, 108);
  context.fillRect(96, 132, width - 192, 3);
  context.font = `500 34px ${MONO}`;
  ['whatever you', 'care about,', 'in whatever', 'language'].forEach((line, index) => context.fillText(line, width / 2, 214 + index * 62));
  context.fillRect(96, 462, width - 192, 3);
  context.font = `italic 500 34px ${BODY}`;
  context.fillText('We print your paper', width / 2, 530);
  context.fillText('on the spot.', width / 2, 574);
  return canvas;
}

const PALETTES = [
  ['#e8dcc0', '#b5462f', '#23405c', '#d9a441'],
  ['#f3eee1', '#2f5a45', '#ff5fa8', '#17140f'],
  ['#1f2a2e', '#d9a441', '#e8dcc0', '#7c2f2a'],
  ['#f3eee1', '#23405c', '#b5462f', '#5f8a8b'],
];

/**
 * Four pictures for the walls, each painted from the same number every time.
 * They are stand-ins, made up here, for the work of the artists who would show in the shop.
 */
export function artworkCanvas(index: number) {
  const width = 480;
  const height = index === 0 ? 365 : 608;
  const { canvas, context } = makeCanvas(width, height);
  const random = seeded(100 + index * 17);
  const [ground, first, second, third] = PALETTES[index % PALETTES.length];
  context.fillStyle = ground;
  context.fillRect(0, 0, width, height);

  if (index === 0) {
    // Soft-edged bands of colour, one over another.
    [first, second, third].forEach((color, band) => {
      const y = 30 + band * ((height - 60) / 3);
      context.fillStyle = color;
      context.globalAlpha = 0.9;
      context.fillRect(34 + random() * 10, y + 8, width - 68 - random() * 16, (height - 60) / 3 - 16);
    });
    context.globalAlpha = 1;
  } else if (index === 1) {
    // Circles and half circles.
    for (let i = 0; i < 7; i++) {
      context.fillStyle = [first, second, third][i % 3];
      context.beginPath();
      context.arc(60 + random() * (width - 120), 70 + random() * (height - 140), 36 + random() * 96, 0, Math.PI * (random() < 0.5 ? 1 : 2));
      context.fill();
    }
  } else if (index === 2) {
    // A quilt of squares.
    const cell = width / 6;
    for (let row = 0; row < Math.ceil(height / cell); row++) {
      for (let column = 0; column < 6; column++) {
        context.fillStyle = [ground, first, second, third][Math.floor(random() * 4)];
        context.fillRect(column * cell + 3, row * cell + 3, cell - 6, cell - 6);
      }
    }
  } else {
    // Slanting stripes.
    context.save();
    context.translate(width / 2, height / 2);
    context.rotate(-0.5);
    for (let stripe = -8; stripe < 9; stripe++) {
      context.fillStyle = [first, second, third, ground][((stripe % 4) + 4) % 4];
      context.fillRect(-width, stripe * 52, width * 2, 30 + random() * 16);
    }
    context.restore();
  }
  grain(context, width, height, 3600, random);
  return canvas;
}
