import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function PageShell({ children }) {
  return (
    <main className="min-h-screen bg-[#fff1f6] text-[#32111f]">
      <SiteHeader variant="light" />
      {children}
      <SiteFooter />
    </main>
  );
}
