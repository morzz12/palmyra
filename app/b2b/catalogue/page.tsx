import Link from "next/link";
import { getProducts, getCategories } from "@/lib/data";

type Props = { searchParams: Promise<{ category?: string }> };

export default async function B2BCataloguePage({ searchParams }: Props) {
  const { category } = await searchParams;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Gate notice */}
      <div className="bg-[#FEFDE8] border border-[#E8E6DD] rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <span className="text-2xl">🔒</span>
        <div>
          <p className="font-semibold text-[#141413]">Wholesale pricing is visible to approved accounts only.</p>
          <p className="text-sm text-[#3D3D3D] mt-0.5">
            Prices shown are for illustration. <Link href="/b2b/login" className="text-[#284734] font-semibold hover:underline">Sign in</Link> or{" "}
            <Link href="/b2b/register" className="text-[#284734] font-semibold hover:underline">apply for an account</Link> to unlock trade pricing.
          </p>
        </div>
      </div>

      <h1 className="text-3xl font-bold text-[#141413] mb-2">Wholesale Price List</h1>
      <p className="text-[#888888] mb-8">{filtered.length} products · Prices per unit · MOQ applies</p>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Category sidebar */}
        <aside className="w-full lg:w-56 shrink-0">
          <h2 className="font-semibold text-[#141413] mb-4 text-sm uppercase tracking-wide">Categories</h2>
          <ul className="space-y-1">
            <li>
              <a
                href="/b2b/catalogue"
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
                  href={`/b2b/catalogue?category=${cat.slug}`}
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

        {/* Product table */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#1F3528] text-white">
                <th className="text-left px-4 py-3 rounded-tl-xl font-semibold">Product</th>
                <th className="text-left px-4 py-3 font-semibold">Category</th>
                <th className="text-right px-4 py-3 font-semibold">Unit</th>
                <th className="text-right px-4 py-3 font-semibold">Wholesale Price</th>
                <th className="text-right px-4 py-3 font-semibold">MOQ</th>
                <th className="text-right px-4 py-3 rounded-tr-xl font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr
                  key={p.id}
                  className={`border-b border-[#E7E7E7] ${i % 2 === 0 ? "bg-white" : "bg-[#FAF9F5]"} hover:bg-[#DFECE1]/40 transition-colors`}
                >
                  <td className="px-4 py-4 font-semibold text-[#141413]">{p.name}</td>
                  <td className="px-4 py-4 text-[#83705C] capitalize">{p.category.replace(/-/g, " ")}</td>
                  <td className="px-4 py-4 text-right text-[#3D3D3D]">{p.unit}</td>
                  <td className="px-4 py-4 text-right font-bold text-[#284734]">
                    £{p.wholesalePrice.toFixed(2)}
                  </td>
                  <td className="px-4 py-4 text-right text-[#3D3D3D]">
                    {p.moq} {p.unit}
                  </td>
                  <td className="px-4 py-4 text-right">
                    {p.inStock ? (
                      <span className="inline-block bg-[#DFECE1] text-[#284734] text-xs font-semibold px-2 py-1 rounded-full">
                        In Stock
                      </span>
                    ) : (
                      <span className="inline-block bg-[#E7E7E7] text-[#888888] text-xs font-semibold px-2 py-1 rounded-full">
                        Out of Stock
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-xs text-[#888888] mt-4">
            * All prices are exclusive of VAT. MOQ = Minimum Order Quantity. Contact us for bespoke pricing on large volumes.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 bg-[#1F3528] rounded-2xl p-8 text-center text-white">
        <h2 className="text-xl font-bold mb-2">Ready to place a wholesale order?</h2>
        <p className="text-[#D6D2C4] mb-6 text-sm">Apply for an account or get in touch to discuss your requirements.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/b2b/register" className="bg-[#DFECE1] text-[#1F3528] font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors text-sm">
            Apply for Account
          </Link>
          <Link href="/b2b/contact" className="border border-[#DFECE1] text-[#DFECE1] font-semibold px-6 py-2.5 rounded-full hover:bg-[#DFECE1] hover:text-[#1F3528] transition-colors text-sm">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
