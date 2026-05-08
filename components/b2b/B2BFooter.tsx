import Link from "next/link";

export default function B2BFooter() {
  return (
    <footer className="bg-[#141413] text-[#D6D2C4] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Palmyra Food" className="h-8 w-auto brightness-0 invert mb-2" />
            <p className="text-sm text-[#888888]">Dedicated wholesale division for business customers.</p>
          </div>
          <div className="flex gap-10 text-sm">
            <div>
              <p className="text-white font-semibold mb-3">Wholesale</p>
              <ul className="space-y-1 text-[#888888]">
                <li><Link href="/b2b/catalogue" className="hover:text-white transition-colors">Price List</Link></li>
                <li><Link href="/b2b/register" className="hover:text-white transition-colors">Register</Link></li>
                <li><Link href="/b2b/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-3">Account</p>
              <ul className="space-y-1 text-[#888888]">
                <li><Link href="/b2b/login" className="hover:text-white transition-colors">Sign In</Link></li>
                <li><Link href="/" className="hover:text-white transition-colors">Back to Shop</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-[#284734]/40 mt-8 pt-6 text-xs text-[#83705C]">
          © {new Date().getFullYear()} Palmyra Wholesale. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
