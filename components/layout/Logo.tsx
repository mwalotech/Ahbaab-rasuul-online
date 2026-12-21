import Image from "next/image";

// The logo file has a black background; mix-blend-screen makes it vanish on dark surfaces.
export default function Logo({ size = 44 }: { size?: number }) {
  return (<span className="spin3d"><Image src="/images/logo.png" alt="Ahbaab Rasuul" width={size} height={size} priority className="mix-blend-screen" /></span>);
}
