"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart";

const NAV = [
  {
    label: "Snacks & Sweets",
    items: ["Confectionary & Snacks", "Dry Fruits & Dates"],
  },
  {
    label: "Pantry Essentials",
    items: ["Pasta & Rice & Noodles", "Pulses & Grains & Seeds", "Tomato Paste & Sauces", "Oil & Soups"],
  },
  {
    label: "Beverages",
    items: ["Softdrinks & Beverage", "Tea & Coffee"],
  },
  {
    label: "Fresh & Chilled",
    items: ["Chilled & Dairy", "Frozen & Others", "Olives & Pickles"],
  },
  {
    label: "Specialty & More",
    items: ["Herbs & Spices", "Honey & Jam", "Ready Meals", "Kitchenware"],
  },
];

function toSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function Navbar() {
  const { count } = useCart();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/catalogue?search=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1F3528] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Palmyra Food" className="h-10 w-auto brightness-0 invert" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <Link href="/" className="px-3 py-2 text-sm font-medium hover:text-[#DFECE1] transition-colors">
              Home
            </Link>
            {NAV.map((group) => (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium hover:text-[#DFECE1] transition-colors whitespace-nowrap">
                  {group.label}
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === group.label ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {openMenu === group.label && (
                  <div className="absolute top-full left-0 w-56 bg-white text-[#141413] rounded-xl shadow-xl border border-[#E7E7E7] py-2 z-50">
                    {group.items.map((item) => (
                      <Link
                        key={item}
                        href={`/catalogue?category=${toSlug(item)}`}
                        onClick={() => setOpenMenu(null)}
                        className="block px-4 py-2.5 text-sm hover:bg-[#E8E6DD] transition-colors"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 hover:text-[#DFECE1] transition-colors text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-3 bg-[#DFECE1] text-[#1F3528] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>

            {/* Search icon */}
            <button
              onClick={() => setSearchOpen((o) => !o)}
              className="p-2 rounded-lg hover:bg-[#284734] transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </button>

            {/* B2B */}
            <Link
              href="/b2b"
              className="hidden sm:inline-block bg-[#DFECE1] text-[#1F3528] text-sm font-semibold px-4 py-2 rounded-full hover:bg-white transition-colors whitespace-nowrap"
            >
              Wholesale / B2B
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#284734] transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-[#284734] bg-[#1F3528] px-4 py-3">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products…"
              className="flex-1 bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-full px-5 py-2.5 text-sm outline-none focus:bg-white/20 transition-colors"
            />
            <button
              type="submit"
              className="bg-[#DFECE1] text-[#1F3528] font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-white transition-colors whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#284734] max-h-[80vh] overflow-y-auto bg-[#1F3528]">
          {NAV.map((group) => (
            <div key={group.label} className="border-b border-[#284734]/60">
              <p className="px-4 pt-3 pb-1 text-[#DFECE1] text-xs font-bold uppercase tracking-widest">
                {group.label}
              </p>
              {group.items.map((item) => (
                <Link
                  key={item}
                  href={`/catalogue?category=${toSlug(item)}`}
                  onClick={() => setMobileOpen(false)}
                  className="block px-6 py-2.5 text-sm text-white/80 hover:text-white hover:bg-[#284734] transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          ))}
          <div className="px-4 py-4 flex flex-col gap-2">
            <Link
              href="/b2b"
              onClick={() => setMobileOpen(false)}
              className="block text-center bg-[#DFECE1] text-[#1F3528] font-semibold px-4 py-2.5 rounded-full text-sm"
            >
              Wholesale / B2B
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
