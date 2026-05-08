"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { Category } from "@/lib/data";

export default function CategoryDropdown({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 bg-[#284734] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#1F3528] transition-colors"
      >
        Browse Categories
        <svg
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-lg border border-[#E7E7E7] py-2 z-50 max-h-80 overflow-y-auto">
          <Link
            href="/catalogue"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-[#141413] hover:bg-[#E8E6DD] transition-colors font-semibold"
          >
            All Products
          </Link>
          <div className="border-t border-[#E7E7E7] my-1" />
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalogue?category=${cat.slug}`}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm text-[#3D3D3D] hover:bg-[#E8E6DD] transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
