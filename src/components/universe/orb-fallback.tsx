// Shown while the 3D scene loads, for reduced motion, and on devices without WebGL.
export function OrbFallback({ colour }: { colour: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-start justify-center pt-[22vh]">
      <div
        className="size-36 rounded-full transition-[background-color,box-shadow] duration-500 sm:size-44"
        style={{ backgroundColor: colour, boxShadow: `0 0 80px 20px ${colour}` }}
      />
    </div>
  );
}
