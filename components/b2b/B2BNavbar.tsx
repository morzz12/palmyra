import Link from "next/link";

export default function B2BNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#141413] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + B2B badge */}
          <Link href="/b2b" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#DFECE1] flex items-center justify-center">
              <span className="text-[#1F3528] font-bold text-sm">P</span>
            </div>
            <div>
              <span className="text-lg font-bold tracking-wide">Palmyra</span>
              <span className="ml-2 bg-[#284734] text-[#DFECE1] text-xs font-semibold px-2 py-0.5 rounded-full">
                Wholesale
              </span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#D6D2C4]">
            <Link href="/b2b/catalogue" className="hover:text-white transition-colors">Price List</Link>
            <Link href="/b2b/register" className="hover:text-white transition-colors">Register</Link>
            <Link href="/b2b/contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            <Link
              href="/b2b/login"
              className="text-sm text-[#D6D2C4] hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/"
              className="text-xs border border-[#888888] text-[#888888] px-3 py-1.5 rounded-full hover:border-white hover:text-white transition-colors"
            >
              ← Back to Shop
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
