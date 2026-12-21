import { redirect } from "next/navigation";
import { getRole } from "@/lib/auth/getRole";

// Second server-side check on top of middleware (defense in depth).
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if ((await getRole()) !== "admin") redirect("/login?next=/admin");
  return <>{children}</>;
}
