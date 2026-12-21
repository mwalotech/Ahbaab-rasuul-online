"use client";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import AdminSidebar, { type AdminSection } from "@/components/admin/AdminSidebar";
import AdminOverview from "@/components/admin/AdminOverview";
import ContentManagementTable from "@/components/admin/ContentManagementTable";

import SiteInfo from "@/components/SiteInfo";
import AdminData from "@/components/admin/AdminData";
import LivePanel from "@/components/live/LivePanel";

export default function AdminPage() {
  const { t } = useLanguage();
  const [section, setSection] = useState<AdminSection>("overview");
  return (
    <div>
      <h1 className="page-title">{t.admin.title}</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-[13rem_1fr]">
        <AdminSidebar active={section} onSelect={setSection} />
        <div>{section === "overview" ? <AdminOverview /> : section === "settings" ? <SiteInfo edit />
          : section === "live" ? <LivePanel studio />
          : section === "users" || section === "messages" || section === "logs" ? <AdminData key={section} tab={section} />
          : <ContentManagementTable key={section} kind={section} />}</div>
      </div>
    </div>
  );
}
