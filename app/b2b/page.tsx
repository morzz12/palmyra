import Link from "next/link";

export default function B2BLandingPage() {
  const perks = [
    { icon: "💰", title: "Trade Pricing", desc: "Access exclusive wholesale rates on our full product range." },
    { icon: "📦", title: "Bulk Orders", desc: "Order in volume with minimum order quantities designed for businesses." },
    { icon: "🚚", title: "Priority Delivery", desc: "Dedicated logistics for reliable, on-time wholesale deliveries." },
    { icon: "🤝", title: "Account Manager", desc: "A dedicated point of contact for your account and orders." },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-[#141413] py-24 px-4 text-white text-center">
        <p className="text-[#83705C] text-sm font-semibold uppercase tracking-widest mb-3">Palmyra Wholesale</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-5 max-w-2xl mx-auto">
          The Smarter Way to Source Food for Your Business
        </h1>
        <p className="text-[#D6D2C4] text-lg max-w-xl mx-auto mb-10">
          Competitive trade pricing, flexible MOQs, and a dedicated wholesale team — built for restaurants, retailers, and food businesses.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/b2b/register"
            className="bg-[#284734] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
          >
            Apply for an Account
          </Link>
          <Link
            href="/b2b/catalogue"
            className="border border-[#DFECE1] text-[#DFECE1] px-8 py-3 rounded-full font-semibold hover:bg-[#DFECE1] hover:text-[#141413] transition-colors"
          >
            View Price List
          </Link>
        </div>
      </section>

      {/* Perks */}
      <section className="bg-[#FAF9F5] py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-[#141413] text-center mb-12">Why Palmyra Wholesale?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((p) => (
              <div key={p.title} className="bg-white border border-[#E7E7E7] rounded-2xl p-6 text-center">
                <div className="text-3xl mb-3">{p.icon}</div>
                <h3 className="font-bold text-[#141413] mb-2">{p.title}</h3>
                <p className="text-sm text-[#3D3D3D] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#DFECE1] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-[#141413] mb-12">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Apply", desc: "Fill in our quick business registration form with your company details." },
              { step: "2", title: "Get Approved", desc: "Our team reviews your application within 1-2 business days." },
              { step: "3", title: "Start Ordering", desc: "Log in and access wholesale pricing, MOQs, and your account manager." },
            ].map((s) => (
              <div key={s.step} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#284734] text-white text-xl font-bold flex items-center justify-center mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-[#141413] mb-2">{s.title}</h3>
                <p className="text-sm text-[#3D3D3D]">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/b2b/register"
              className="bg-[#284734] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#284734] py-16 px-4 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Questions? Talk to Our Team</h2>
        <p className="text-[#DFECE1] mb-6">We're here Monday – Friday, 8am to 6pm.</p>
        <Link
          href="/b2b/contact"
          className="border-2 border-[#DFECE1] text-[#DFECE1] px-7 py-3 rounded-full font-semibold hover:bg-[#DFECE1] hover:text-[#284734] transition-colors"
        >
          Contact Us
        </Link>
      </section>
    </>
  );
}
