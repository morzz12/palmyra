"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { items, remove, update, total, count } = useCart();

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-[#141413] mb-8">Your Cart</h1>

        {count === 0 ? (
          <div className="text-center py-24">
            <p className="text-[#888888] text-lg mb-6">Your cart is empty.</p>
            <Link
              href="/catalogue"
              className="bg-[#284734] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Items */}
            <div className="flex-1 space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 bg-white border border-[#E7E7E7] rounded-2xl p-4"
                >
                  <div className="w-20 h-20 rounded-xl bg-white border border-[#E7E7E7] shrink-0 overflow-hidden flex items-center justify-center">
                    {product.image?.startsWith("http") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="text-xs text-[#83705C]">No image</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#141413] truncate">{product.name}</p>
                    <p className="text-sm text-[#83705C]">£{product.price.toFixed(2)} / {product.unit}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => update(product.id, quantity - 1)}
                      className="w-8 h-8 rounded-full border border-[#E7E7E7] flex items-center justify-center text-[#3D3D3D] hover:bg-[#E8E6DD] transition-colors"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold text-[#141413]">{quantity}</span>
                    <button
                      onClick={() => update(product.id, quantity + 1)}
                      className="w-8 h-8 rounded-full border border-[#E7E7E7] flex items-center justify-center text-[#3D3D3D] hover:bg-[#E8E6DD] transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <p className="w-20 text-right font-bold text-[#284734]">
                    £{(product.price * quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => remove(product.id)}
                    className="text-[#888888] hover:text-red-500 transition-colors ml-2"
                    aria-label="Remove item"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:w-80 shrink-0">
              <div className="bg-[#DFECE1] rounded-2xl p-6 sticky top-24">
                <h2 className="font-bold text-[#141413] text-lg mb-4">Order Summary</h2>
                <div className="space-y-3 mb-4 text-sm text-[#3D3D3D]">
                  <div className="flex justify-between">
                    <span>Subtotal ({count} items)</span>
                    <span>£{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span className="text-[#284734] font-medium">Calculated at checkout</span>
                  </div>
                </div>
                <div className="border-t border-[#284734]/20 pt-4 flex justify-between font-bold text-[#141413] mb-6">
                  <span>Total</span>
                  <span>£{total.toFixed(2)}</span>
                </div>
                <Link
                  href="/checkout"
                  className="block w-full bg-[#284734] text-white text-center py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/catalogue"
                  className="block w-full text-center text-[#284734] font-medium text-sm mt-4 hover:underline"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
