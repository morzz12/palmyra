"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-[#1F3528] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            {/* Logo placeholder — replace with <Image> once logo is provided */}
            <div className="w-10 h-10 rounded-full bg-[#DFECE1] flex items-center justify-center">
              <span className="text-[#1F3528] font-bold text-sm">P</span>
            </div>
            <span className="text-xl font-bold tracking-wide">Palmyra</span>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-[#DFECE1] transition-colors">Home</Link>
            <Link href="/catalogue" className="hover:text-[#DFECE1] transition-colors">Shop</Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 hover:text-[#DFECE1] transition-colors text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Cart</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-3 bg-[#DFECE1] text-[#1F3528] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>

            {/* B2B button */}
            <Link
              href="/b2b"
              className="ml-2 bg-[#DFECE1] text-[#1F3528] text-sm font-semibold px-4 py-2 rounded-full hover:bg-white transition-colors whitespace-nowrap"
            >
              Wholesale / B2B
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
