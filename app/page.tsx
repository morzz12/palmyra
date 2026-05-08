import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories, products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featured = products.filter((p) => p.inStock).slice(0, 4);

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
            {/* Hero image placeholder */}
            <div className="flex-1 flex justify-center">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl bg-[#284734]/10 flex items-center justify-center border-2 border-dashed border-[#284734]/30">
                <span className="text-[#83705C] text-sm">Hero image coming soon</span>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-bold text-[#141413] mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/catalogue?category=${cat.slug}`}
                className="group flex flex-col items-center bg-[#E8E6DD] rounded-2xl p-5 hover:bg-[#DFECE1] transition-colors text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#284734]/15 flex items-center justify-center mb-3 group-hover:bg-[#284734]/25 transition-colors">
                  <span className="text-2xl">🌿</span>
                </div>
                <span className="text-sm font-semibold text-[#141413]">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="bg-[#FEFDE8] py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-[#141413]">Featured Products</h2>
              <Link href="/catalogue" className="text-[#284734] font-semibold text-sm hover:underline">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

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
