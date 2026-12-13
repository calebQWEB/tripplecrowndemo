import ParentPortalDemo from "@/components/parent-portal-demo";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata = {
  title: "Parent Portal",
  description:
    "Preview the Triple Crown College parent portal concept for results, fees, calendars, notices and forms.",
};

export default function ParentPortalPage() {
  return (
    <>
      <SiteHeader />
      <ParentPortalDemo />
      <SiteFooter />
    </>
  );
}
