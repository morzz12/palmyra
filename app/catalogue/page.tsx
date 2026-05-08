import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products, categories } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

type Props = { searchParams: Promise<{ category?: string }> };

export default async function CataloguePage({ searchParams }: Props) {
  const { category } = await searchParams;
  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-[#141413] mb-2">
          {category ? categories.find((c) => c.slug === category)?.name ?? "Products" : "All Products"}
        </h1>
        <p className="text-[#888888] mb-8">{filtered.length} products</p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filters */}
          <aside className="w-full lg:w-56 shrink-0">
            <h2 className="font-semibold text-[#141413] mb-4 text-sm uppercase tracking-wide">Categories</h2>
            <ul className="space-y-1">
              <li>
                <a
                  href="/catalogue"
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    !category ? "bg-[#284734] text-white font-semibold" : "text-[#3D3D3D] hover:bg-[#E8E6DD]"
                  }`}
                >
                  All Products
                </a>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`/catalogue?category=${cat.slug}`}
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      category === cat.slug
                        ? "bg-[#284734] text-white font-semibold"
                        : "text-[#3D3D3D] hover:bg-[#E8E6DD]"
                    }`}
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <p className="text-[#888888]">No products found in this category.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
