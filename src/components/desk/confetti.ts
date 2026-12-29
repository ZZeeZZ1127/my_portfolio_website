import { prefersStill } from "./motion";

/** Paper scraps and curled streamers in the desk's own colours. Pure red stays with the seal. */
const COLOURS = ["--yolk", "--orange", "--rain-blue", "--moss-light", "--cream"];
const PER_BURST = 70;
const MOST = 350;

type Piece = {
  x: number; y: number; vx: number; vy: number;
  streamer: boolean; w: number; h: number; colour: string;
  turn: number; spin: number; flip: number; flutter: number;
};

let canvas: HTMLCanvasElement | undefined;
let pieces: Piece[] = [];
let shadow = "";
let frame = 0;
let clear: ReturnType<typeof setTimeout>;

const between = (a: number, b: number) => a + Math.random() * (b - a);

function draw(ctx: CanvasRenderingContext2D, p: Piece) {
  const paint = (dx: number, dy: number, colour: string) => {
    ctx.save();
    ctx.translate(p.x + dx, p.y + dy);
    ctx.rotate(p.turn);
    if (p.streamer) {
      ctx.beginPath();
      for (let i = 0; i <= 16; i++) {
        const along = (i / 16 - 0.5) * p.h;
        ctx.lineTo(Math.sin(i * 0.9 + p.flip) * 7, along);
      }
      ctx.lineWidth = p.w;
      ctx.lineJoin = "round";
      ctx.strokeStyle = colour;
      ctx.stroke();
    } else {
      // Turning over in the air, a scrap looks thinner and thicker.
      ctx.scale(1, Math.max(0.15, Math.abs(Math.cos(p.flip))));
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.moveTo(-p.w / 2, -p.h / 2);
      ctx.lineTo(p.w / 2, -p.h * 0.4);
      ctx.lineTo(p.w * 0.42, p.h / 2);
      ctx.lineTo(-p.w * 0.46, p.h * 0.42);
      ctx.fill();
    }
    ctx.restore();
  };
  paint(3, 4, shadow);
  paint(0, 0, p.colour);
}

function sheet() {
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:60;pointer-events:none";
    document.body.append(canvas);
  }
  const sharp = Math.min(2, window.devicePixelRatio);
  const [w, h] = [Math.round(window.innerWidth * sharp), Math.round(window.innerHeight * sharp)];
  if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(sharp, 0, 0, sharp, 0, 0);
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  return ctx;
}

function tidy() {
  canvas?.remove();
  canvas = undefined;
  pieces = [];
  frame = 0;
}

/** Throws paper up from an element. Visitors who asked for less motion see it lie around the element instead. */
export function confetti(from: Element) {
  const box = from.getBoundingClientRect();
  const style = getComputedStyle(from);
  const colours = COLOURS.map((c) => style.getPropertyValue(c));
  shadow = style.getPropertyValue("--shadow");
  const still = prefersStill();
  if (still) pieces = [];

  for (let i = 0; i < PER_BURST; i++) {
    const streamer = i % 5 === 0;
    const angle = -Math.PI / 2 + between(-0.95, 0.95);
    const speed = between(450, 1250);
    pieces.push({
      x: still ? between(box.left - 30, box.right + 30) : between(box.left + 20, box.right - 20),
      y: still ? (i % 2 ? box.top - between(4, 46) : box.bottom + between(4, 46)) : box.top + box.height / 2,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      streamer,
      w: streamer ? between(5, 8) : between(9, 17),
      h: streamer ? between(46, 80) : between(8, 15),
      colour: colours[(i + Math.floor(i / 5)) % colours.length],
      turn: between(0, Math.PI * 2),
      spin: between(-4, 4),
      flip: between(0, Math.PI * 2),
      flutter: between(5, 11),
    });
  }
  pieces = pieces.slice(-MOST);

  if (still) {
    const ctx = sheet();
    pieces.forEach((p) => draw(ctx, p));
    clearTimeout(clear);
    clear = setTimeout(tidy, 1800);
    return;
  }
  if (frame) return;

  let last = performance.now();
  const step = (now: number) => {
    const dt = Math.min(0.04, Math.max(0, now - last) / 1000);
    last = now;
    const ctx = sheet();
    const drag = Math.exp(-2.1 * dt);
    pieces = pieces.filter((p) => p.y < window.innerHeight + 60);
    for (const p of pieces) {
      p.vx *= drag;
      p.vy = p.vy * drag + 760 * dt;
      p.flip += p.flutter * dt;
      p.turn += p.spin * dt;
      p.x += (p.vx + Math.sin(p.flip) * 45) * dt;
      p.y += p.vy * dt;
      draw(ctx, p);
    }
    if (pieces.length) frame = requestAnimationFrame(step);
    else tidy();
  };
  frame = requestAnimationFrame(step);
}
