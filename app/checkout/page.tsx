"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, total, count } = useCart();
  const [submitted, setSubmitted] = useState(false);

  if (count === 0 && !submitted) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-24 text-center px-4">
          <div>
            <p className="text-[#888888] text-lg mb-6">Your cart is empty.</p>
            <Link href="/catalogue" className="bg-[#284734] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors">
              Shop Now
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-24 text-center px-4">
          <div>
            <div className="w-16 h-16 rounded-full bg-[#DFECE1] flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
            <h1 className="text-3xl font-bold text-[#141413] mb-3">Order Placed!</h1>
            <p className="text-[#3D3D3D] mb-8">Thank you for your order. We will be in touch shortly with confirmation details.</p>
            <Link href="/" className="bg-[#284734] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors">
              Back to Home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-[#141413] mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Form */}
          <form
            className="flex-1 space-y-6"
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          >
            <section>
              <h2 className="font-semibold text-[#141413] text-lg mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">First Name</label>
                  <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Last Name</label>
                  <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Email</label>
                  <input type="email" required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Phone</label>
                  <input type="tel" className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-semibold text-[#141413] text-lg mb-4">Delivery Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Address Line 1</label>
                  <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Address Line 2</label>
                  <input className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">City</label>
                  <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Postcode</label>
                  <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
                </div>
              </div>
            </section>

            <button
              type="submit"
              className="w-full bg-[#284734] text-white py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
            >
              Place Order — £{total.toFixed(2)}
            </button>
          </form>

          {/* Order summary */}
          <div className="lg:w-80 shrink-0">
            <div className="bg-[#DFECE1] rounded-2xl p-6 sticky top-24">
              <h2 className="font-bold text-[#141413] mb-4">Order Summary</h2>
              <ul className="space-y-3 mb-4">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex justify-between text-sm text-[#3D3D3D]">
                    <span className="truncate mr-2">{product.name} × {quantity}</span>
                    <span className="font-medium shrink-0">£{(product.price * quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-[#284734]/20 pt-4 flex justify-between font-bold text-[#141413]">
                <span>Total</span>
                <span>£{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
