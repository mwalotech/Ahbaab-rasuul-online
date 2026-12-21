import Image from "next/image";

// The logo file has a black background; mix-blend-screen makes it vanish on dark surfaces.
export default function Logo({ size = 44 }: { size?: number }) {
  return <Image src="/images/logo.png" alt="Ahbaab Rasuul" width={size} height={size} priority className="mix-blend-screen" />;
}
