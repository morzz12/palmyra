import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCategories } from "@/lib/data";
import CategoryCollage from "@/components/CategoryCollage";
import OffersCarousel from "@/components/OffersCarousel";

export default async function HomePage() {
  const categories = await getCategories();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#DFECE1] py-20 px-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <p className="text-[#83705C] text-sm font-semibold uppercase tracking-widest mb-3">
                Fresh · Natural · Wholesale
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-[#141413] leading-tight mb-5">
                Quality Foods,<br />Delivered to Your Door
              </h1>
              <p className="text-[#3D3D3D] text-lg mb-8 max-w-lg">
                From fresh produce to pantry staples — shop our full range of premium food products at great prices.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  href="/catalogue"
                  className="bg-[#284734] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors"
                >
                  Shop Now
                </Link>
                <Link
                  href="/b2b"
                  className="border-2 border-[#284734] text-[#284734] px-7 py-3 rounded-full font-semibold hover:bg-[#284734] hover:text-white transition-colors"
                >
                  Wholesale Enquiry
                </Link>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero.jpg"
                alt="Palmyra Food"
                className="w-72 h-72 md:w-96 md:h-96 rounded-2xl object-cover shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* Category Collage */}
        <CategoryCollage categories={categories} />

        {/* Offers Carousel */}
        <OffersCarousel />

        {/* B2B Banner */}
        <section className="bg-[#1F3528] py-16 px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Are you a business?</h2>
          <p className="text-[#D6D2C4] text-lg mb-8 max-w-xl mx-auto">
            Get access to wholesale pricing, bulk discounts, and dedicated account management.
          </p>
          <Link
            href="/b2b"
            className="bg-[#DFECE1] text-[#1F3528] font-semibold px-8 py-3 rounded-full hover:bg-white transition-colors"
          >
            Apply for a Wholesale Account
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
