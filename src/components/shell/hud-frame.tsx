/** Decorative HUD corner brackets framing the whole viewport. */
export function HudFrame() {
  const common =
    "pointer-events-none absolute h-8 w-8 border-cyan/40";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[110]">
      <span className={`${common} left-3 top-3 border-l-2 border-t-2`} />
      <span className={`${common} right-3 top-3 border-r-2 border-t-2`} />
      <span className={`${common} bottom-3 left-3 border-b-2 border-l-2`} />
      <span className={`${common} bottom-3 right-3 border-b-2 border-r-2`} />
      {/* subtle edge ticks */}
      <span className="absolute left-1/2 top-3 h-2 w-px -translate-x-1/2 bg-cyan/30" />
      <span className="absolute bottom-3 left-1/2 h-2 w-px -translate-x-1/2 bg-cyan/30" />
    </div>
  );
}
