"use client";

import Link from "next/link";
import { Product } from "@/lib/data";
import { useCart } from "@/lib/cart";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#E7E7E7] hover:shadow-md transition-shadow flex flex-col">
      <Link href={`/products/${product.slug}`}>
        <div className="aspect-square bg-white flex items-center justify-center overflow-hidden">
          {product.image?.startsWith("http") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2" />
          ) : (
            <span className="text-[#83705C] text-sm">Photo coming soon</span>
          )}
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-[#83705C] uppercase tracking-wide mb-1">{product.category.replace(/-/g, " ")}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-[#141413] mb-2 hover:text-[#284734] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-bold text-[#284734]">£{product.price.toFixed(2)}</span>
          {product.inStock ? (
            <button
              onClick={() => add(product)}
              className="bg-[#284734] text-white text-sm px-4 py-2 rounded-full hover:bg-[#1F3528] transition-colors"
            >
              Add to Cart
            </button>
          ) : (
            <span className="text-xs text-[#888888] border border-[#E7E7E7] px-3 py-2 rounded-full">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
