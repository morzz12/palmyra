"use client";

import { useState } from "react";
import Link from "next/link";

export default function B2BRegisterPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#DFECE1] flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
        <h1 className="text-3xl font-bold text-[#141413] mb-3">Application Submitted</h1>
        <p className="text-[#3D3D3D] mb-8">
          Thank you for applying! Our team will review your application and contact you within 1–2 business days.
        </p>
        <Link href="/b2b" className="bg-[#284734] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors">
          Back to Wholesale Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-[#141413] mb-2">Apply for a Wholesale Account</h1>
      <p className="text-[#888888] mb-8">
        Fill in the details below and our team will be in touch within 1–2 business days.
      </p>

      <form
        className="space-y-6"
        onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      >
        {/* Business details */}
        <section className="bg-white border border-[#E7E7E7] rounded-2xl p-6">
          <h2 className="font-semibold text-[#141413] mb-4">Business Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Business Name *</label>
              <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Business Type *</label>
              <select required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734] bg-white">
                <option value="">Select type...</option>
                <option>Restaurant / Café</option>
                <option>Retailer / Supermarket</option>
                <option>Food Manufacturer</option>
                <option>Caterer</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Company Registration No.</label>
              <input className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" placeholder="Optional" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">VAT Number</label>
              <input className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" placeholder="Optional" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Estimated Monthly Volume *</label>
              <select required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734] bg-white">
                <option value="">Select range...</option>
                <option>Under £500</option>
                <option>£500 – £2,000</option>
                <option>£2,000 – £10,000</option>
                <option>£10,000+</option>
              </select>
            </div>
          </div>
        </section>

        {/* Contact details */}
        <section className="bg-white border border-[#E7E7E7] rounded-2xl p-6">
          <h2 className="font-semibold text-[#141413] mb-4">Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">First Name *</label>
              <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Last Name *</label>
              <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Email *</label>
              <input type="email" required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Phone *</label>
              <input type="tel" required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Business Address *</label>
              <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
          </div>
        </section>

        {/* Additional info */}
        <section className="bg-white border border-[#E7E7E7] rounded-2xl p-6">
          <h2 className="font-semibold text-[#141413] mb-4">Additional Information</h2>
          <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Tell us about your business</label>
          <textarea
            rows={4}
            className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734] resize-none"
            placeholder="Products you're interested in, order frequency, any questions..."
          />
        </section>

        <button
          type="submit"
          className="w-full bg-[#284734] text-white py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
        >
          Submit Application
        </button>
        <p className="text-center text-sm text-[#888888]">
          Already have an account?{" "}
          <Link href="/b2b/login" className="text-[#284734] font-semibold hover:underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
