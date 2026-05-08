import Link from "next/link";

export default function B2BNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#141413] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + B2B badge */}
          <Link href="/b2b" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Palmyra Food" className="h-9 w-auto brightness-0 invert" />
            <span className="bg-[#284734] text-[#DFECE1] text-xs font-semibold px-2 py-0.5 rounded-full">
              Wholesale
            </span>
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
              className="bg-[#DFECE1] text-[#141413] text-sm font-semibold px-4 py-2 rounded-full hover:bg-white transition-colors whitespace-nowrap"
            >
              ← Back to Store
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
