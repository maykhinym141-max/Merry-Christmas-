export function FairyLights() {
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-30 pointer-events-none flex justify-around items-start px-2 pt-[3px]"
    >
      <div className="absolute top-[3px] left-0 right-0 h-px bg-[#e6c173]/25" />
      {Array.from({ length: 14 }).map((_, index) => (
        <span key={index} className="fairy-bulb relative" />
      ))}
    </div>
  );
}
