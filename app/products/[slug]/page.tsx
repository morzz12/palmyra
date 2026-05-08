import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/lib/data";
import AddToCartButton from "@/components/AddToCartButton";

type Props = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Image */}
          <div className="flex-1">
            <div className="rounded-2xl bg-white aspect-square flex items-center justify-center overflow-hidden border border-[#E7E7E7]">
              {product.image?.startsWith("http") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                <span className="text-[#83705C] text-sm">Product photo coming soon</span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex-1">
            <p className="text-sm text-[#83705C] uppercase tracking-wide mb-2">
              {product.category.replace(/-/g, " ")}
            </p>
            <h1 className="text-3xl font-bold text-[#141413] mb-4">{product.name}</h1>
            <p className="text-[#3D3D3D] leading-relaxed mb-6">{product.description}</p>

            <div className="bg-[#DFECE1] rounded-xl p-5 mb-6">
              <p className="text-3xl font-bold text-[#284734] mb-1">
                £{product.price.toFixed(2)}
                <span className="text-base font-normal text-[#83705C] ml-2">/ {product.unit}</span>
              </p>
              {product.inStock ? (
                <span className="inline-block text-xs font-semibold text-[#284734] bg-white px-3 py-1 rounded-full mt-2">
                  In Stock
                </span>
              ) : (
                <span className="inline-block text-xs font-semibold text-[#888888] bg-white px-3 py-1 rounded-full mt-2">
                  Out of Stock
                </span>
              )}
            </div>

            {product.inStock && <AddToCartButton product={product} />}

            <p className="text-sm text-[#83705C] mt-6">
              Looking for wholesale pricing?{" "}
              <a href="/b2b" className="text-[#284734] font-semibold hover:underline">
                Apply for a B2B account →
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
