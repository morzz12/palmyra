"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const offers = [
  {
    id: 1,
    badge: "Limited Time",
    title: "Bulk Grains & Pulses",
    subtitle: "20% off when you order 50+ units",
    description: "Stock up on basmati rice, red lentils, chickpeas and more at our best wholesale rates. Perfect for restaurants and retailers.",
    cta: "Shop Grains",
    href: "/catalogue?category=grains-pulses",
    bg: "from-[#284734] to-[#1F3528]",
    accent: "#DFECE1",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80",
  },
  {
    id: 2,
    badge: "Free Delivery",
    title: "Fresh Produce Week",
    subtitle: "Free delivery on orders over £200",
    description: "From seasonal vegetables to premium fruits — get your fresh produce delivered at no extra cost all week long.",
    cta: "Shop Produce",
    href: "/catalogue?category=fresh-produce",
    bg: "from-[#3D6B4F] to-[#284734]",
    accent: "#FEFDE8",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80",
  },
  {
    id: 3,
    badge: "Bundle Deal",
    title: "Oils & Condiments",
    subtitle: "Buy 12 get 2 free on selected lines",
    description: "Top up your pantry with extra virgin olive oil, sunflower oil, vinegars and a full range of sauces and condiments.",
    cta: "Shop Oils",
    href: "/catalogue?category=oils-condiments",
    bg: "from-[#83705C] to-[#5C4F3D]",
    accent: "#FAF9F5",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80",
  },
  {
    id: 4,
    badge: "New In",
    title: "Wholesale Snacks Range",
    subtitle: "Over 80 lines now available",
    description: "We've expanded our snacks range — crisps, nuts, biscuits, confectionery and more. Ideal for convenience stores and cafés.",
    cta: "Shop Snacks",
    href: "/catalogue?category=snacks",
    bg: "from-[#1F3528] to-[#141413]",
    accent: "#DFECE1",
    image: "https://images.unsplash.com/photo-1760997707695-f0b5527e5de9?w=600&q=80",
  },
  {
    id: 5,
    badge: "Wholesale Special",
    title: "Dairy & Eggs",
    subtitle: "15% off on orders of 100+ units",
    description: "Consistent quality dairy products sourced fresh every week. Great rates on milk, cheese, butter and free-range eggs.",
    cta: "Shop Dairy",
    href: "/catalogue?category=dairy-eggs",
    bg: "from-[#4A7C59] to-[#284734]",
    accent: "#FEFDE8",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600&q=80",
  },
];

export default function OffersCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % offers.length), []);
  const prev = () => setCurrent((c) => (c - 1 + offers.length) % offers.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const offer = offers[current];

  return (
    <section className="py-12 px-4 bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-[#141413] mb-6">Current Offers</h2>

        <div
          className="relative overflow-hidden rounded-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Slide */}
          <div className={`bg-gradient-to-r ${offer.bg} transition-all duration-500`}>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 px-8 py-12 md:py-16">
              {/* Text */}
              <div className="flex-1 text-white">
                <span
                  className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                  style={{ backgroundColor: offer.accent, color: "#1F3528" }}
                >
                  {offer.badge}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">{offer.title}</h3>
                <p className="text-lg font-semibold mb-3 opacity-90">{offer.subtitle}</p>
                <p className="text-sm opacity-75 mb-8 max-w-md leading-relaxed">{offer.description}</p>
                <Link
                  href={offer.href}
                  className="inline-block font-bold px-7 py-3 rounded-full transition-colors text-sm"
                  style={{ backgroundColor: offer.accent, color: "#1F3528" }}
                >
                  {offer.cta} →
                </Link>
              </div>

              {/* Image */}
              <div className="flex-shrink-0 w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {offers.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-6 h-2 bg-[#284734]" : "w-2 h-2 bg-[#284734]/30 hover:bg-[#284734]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
