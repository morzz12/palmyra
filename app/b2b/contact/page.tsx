"use client";

import { useState } from "react";

export default function B2BContactPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#DFECE1] flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
        <h1 className="text-2xl font-bold text-[#141413] mb-3">Message Sent</h1>
        <p className="text-[#3D3D3D]">We'll get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Info */}
        <div className="lg:w-72 shrink-0">
          <h1 className="text-3xl font-bold text-[#141413] mb-4">Contact Wholesale Team</h1>
          <p className="text-[#3D3D3D] mb-8 leading-relaxed">
            Have a question about pricing, stock, or your account? Our wholesale team is ready to help.
          </p>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-xl mt-0.5">📧</span>
              <div>
                <p className="font-semibold text-[#141413]">Email</p>
                <p className="text-[#3D3D3D]">wholesale@palmyra.co.uk</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xl mt-0.5">📞</span>
              <div>
                <p className="font-semibold text-[#141413]">Phone</p>
                <p className="text-[#3D3D3D]">+44 (0) 000 000 0000</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xl mt-0.5">🕐</span>
              <div>
                <p className="font-semibold text-[#141413]">Hours</p>
                <p className="text-[#3D3D3D]">Mon – Fri, 8am – 6pm</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Form */}
        <form
          className="flex-1 space-y-4"
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Name *</label>
              <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Business Name *</label>
              <input required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Email *</label>
              <input type="email" required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Phone</label>
              <input type="tel" className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Subject *</label>
            <select required className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734] bg-white">
              <option value="">Select topic...</option>
              <option>Pricing enquiry</option>
              <option>Product availability</option>
              <option>Account application</option>
              <option>Existing order</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Message *</label>
            <textarea
              required
              rows={5}
              className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734] resize-none"
              placeholder="Tell us how we can help..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#284734] text-white py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
