"use client";

import { useState, useRef, useEffect } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/data";

const PAGE_SIZE = 24;

export default function InfiniteProductGrid({ products }: { products: Product[] }) {
  const [count, setCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCount(PAGE_SIZE);
  }, [products]);

  useEffect(() => {
    if (count >= products.length) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCount((c) => Math.min(c + PAGE_SIZE, products.length));
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [count, products.length]);

  const visible = products.slice(0, count);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {count < products.length && (
        <div ref={sentinelRef} className="h-10 mt-4 flex items-center justify-center">
          <span className="text-sm text-[#83705C]">Loading more…</span>
        </div>
      )}
    </>
  );
}
