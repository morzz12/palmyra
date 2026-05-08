"use client";

import { useState } from "react";
import { Product } from "@/lib/data";
import { useCart } from "@/lib/cart";

export default function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      onClick={handleAdd}
      className={`w-full py-3 rounded-full font-semibold text-white transition-colors ${
        added ? "bg-[#1F3528]" : "bg-[#284734] hover:bg-[#1F3528]"
      }`}
    >
      {added ? "Added!" : "Add to Cart"}
    </button>
  );
}
