import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts, getCategories } from "@/lib/data";
import InfiniteProductGrid from "@/components/InfiniteProductGrid";

type Props = { searchParams: Promise<{ category?: string; search?: string }> };

export default async function CataloguePage({ searchParams }: Props) {
  const { category, search } = await searchParams;
  const [products, categories] = await Promise.all([getProducts(search), getCategories()]);
  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-[#141413] mb-2">
          {search ? `Results for "${search}"` : category ? (categories.find((c) => c.slug === category)?.name ?? "Products") : "All Products"}
        </h1>
        <p className="text-[#888888] mb-8">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>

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
              <p className="text-[#888888]">{search ? `No products found for "${search}".` : "No products found in this category."}</p>
            ) : (
              <InfiniteProductGrid products={filtered} />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
