import B2BNavbar from "@/components/b2b/B2BNavbar";
import B2BFooter from "@/components/b2b/B2BFooter";

export default function B2BLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <B2BNavbar />
      <main className="flex-1">{children}</main>
      <B2BFooter />
    </>
  );
}
