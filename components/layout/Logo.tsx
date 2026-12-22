// 3D logo: copies of the transparent artwork stacked in depth give it real thickness.
// The back face is turned around so the lettering still reads correctly mid-spin.
const DEPTH = 8;

export default function Logo({ size = 44, label = "Ahbaab Rasuul" }: { size?: number; label?: string }) {
  const step = Math.max(0.6, size / 110);
  const half = ((DEPTH - 1) * step) / 2;
  return (
    <span className="logo3d" style={{ width: size, height: size }} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true}>
      <span className="logo3d-spin">
        {Array.from({ length: DEPTH }, (_, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src="/images/logo-3d.png" alt="" className="logo3d-edge" style={{ transform: `translateZ(${i * step - half}px)` }} />
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-3d.png" alt="" className="logo3d-face" style={{ transform: `translateZ(${half + step}px)` }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-3d.png" alt="" className="logo3d-face" style={{ transform: `rotateY(180deg) translateZ(${half + step}px)` }} />
      </span>
    </span>
  );
}
