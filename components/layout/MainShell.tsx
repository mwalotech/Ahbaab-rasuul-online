"use client";
import { usePathname } from "next/navigation";

// Home is full-bleed (hero sits under the transparent navbar); other pages get a container.
export default function MainShell({ children }: { children: React.ReactNode }) {
  const home = usePathname() === "/";
  return <main id="main" className={home ? "" : "container-page pt-28 pb-20"}>{children}</main>;
}
