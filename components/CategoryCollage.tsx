import Link from "next/link";
import type { Category } from "@/lib/data";

function getCategoryImage(slug: string): string {
  const s = slug.toLowerCase();
  if (s.includes("rice") || s.includes("grain") || s.includes("pulse") || s.includes("cereal") || s.includes("flour") || s.includes("lentil"))
    return "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=900&q=80";
  if (s.includes("dairy") || s.includes("milk") || s.includes("cheese") || s.includes("butter") || s.includes("egg"))
    return "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=900&q=80";
  if (s.includes("meat") || s.includes("chicken") || s.includes("poultry") || s.includes("beef") || s.includes("lamb") || s.includes("pork"))
    return "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=900&q=80";
  if (s.includes("produce") || s.includes("vegetable") || s.includes("veg") || s.includes("fruit") || s.includes("fresh"))
    return "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&q=80";
  if (s.includes("oil") || s.includes("condiment") || s.includes("sauce") || s.includes("spice") || s.includes("herb") || s.includes("vinegar"))
    return "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=900&q=80";
  if (s.includes("frozen"))
    return "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=900&q=80";
  if (s.includes("bread") || s.includes("bak") || s.includes("pastry") || s.includes("cake"))
    return "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=80";
  if (s.includes("drink") || s.includes("beverage") || s.includes("juice") || s.includes("water") || s.includes("tea") || s.includes("coffee"))
    return "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900&q=80";
  if (s.includes("kitchen") || s.includes("cookware") || s.includes("utensil") || s.includes("equipment"))
    return "https://images.unsplash.com/photo-1604414499020-f9ac575bc5ec?w=900&q=80";
  if (s.includes("olive") || s.includes("pickle") || s.includes("pickled"))
    return "https://images.unsplash.com/photo-1612879988258-0d819c297621?w=900&q=80";
  if (s.includes("snack") || s.includes("crisp") || s.includes("chip") || s.includes("nut") || s.includes("biscuit"))
    return "https://images.unsplash.com/photo-1760997707695-f0b5527e5de9?w=900&q=80";
  if (s.includes("seafood") || s.includes("fish") || s.includes("prawn") || s.includes("shrimp"))
    return "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=900&q=80";
  if (s.includes("sweet") || s.includes("confection") || s.includes("chocolate") || s.includes("candy") || s.includes("sugar"))
    return "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=900&q=80";
  if (s.includes("pasta") || s.includes("noodle"))
    return "https://images.unsplash.com/photo-1551462147-37885acc36f1?w=900&q=80";
  if (s.includes("can") || s.includes("tin") || s.includes("preserved"))
    return "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&q=80";
  return "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=900&q=80";
}

export default function CategoryCollage({ categories }: { categories: Category[] }) {
  const visible = categories;
  if (visible.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#141413]">Shop by Category</h2>
        <Link href="/catalogue" className="text-sm font-semibold text-[#284734] hover:underline">
          View all products →
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" style={{ gridAutoRows: "220px" }}>
        {visible.map((cat, i) => (
          <Link
            key={cat.id}
            href={`/catalogue?category=${cat.slug}`}
            className={`relative overflow-hidden rounded-2xl group ${i === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getCategoryImage(cat.slug)}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className={`text-white font-bold leading-tight ${i === 0 ? "text-2xl md:text-3xl" : "text-base"}`}>
                {cat.name}
              </p>
              <p className={`text-white/75 font-medium mt-0.5 ${i === 0 ? "text-sm" : "text-xs"}`}>
                Shop now →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
