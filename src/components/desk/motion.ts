/** True when the visitor's system asks for less movement. */
export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let from: { origin: string; transform: string } | null = null;
let zooming = false;

/** Moves the camera into an object, then calls `open` to show its page. */
export function zoomInto(target: Element, open: () => void) {
  const stage = target.closest<HTMLElement>("[data-stage]");
  if (!stage || prefersStill()) return open();
  if (zooming) return;
  zooming = true;

  const box = target.getBoundingClientRect();
  const frame = stage.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const scale = Math.min(3.4, Math.max(1.7, (window.innerWidth * 0.75) / box.width));
  from = {
    origin: `${x - frame.left}px ${y - frame.top}px`,
    transform: `translate(${window.innerWidth / 2 - x}px, ${window.innerHeight / 2 - y}px) scale(${scale})`,
  };
  stage.style.transformOrigin = from.origin;
  const zoom = stage.animate([{ transform: "none" }, { transform: from.transform }], {
    duration: 520,
    easing: "cubic-bezier(0.6, 0, 0.7, 0.3)",
    fill: "forwards",
  });
  zoom.finished.finally(() => {
    zooming = false;
    // Lets the new page ease in; see `[data-arriving]` in desk.module.css.
    document.documentElement.dataset.arriving = "";
    setTimeout(() => delete document.documentElement.dataset.arriving, 1200);
    open();
  });
}

/** Coming back to the desk pulls the camera out of the object it went into. */
export function zoomOut(stage: HTMLElement) {
  if (!from || prefersStill()) return;
  stage.style.transformOrigin = from.origin;
  stage.animate([{ transform: from.transform }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
  from = null;
}
