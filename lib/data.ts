import { supabase, type ProductRow } from "@/lib/supabase";

function rowToProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    price: row.price,
    wholesalePrice: row.wholesale_price,
    moq: row.moq,
    unit: row.unit,
    image: row.image,
    description: row.description,
    inStock: row.in_stock,
  };
}

function slugToName(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  wholesalePrice: number;
  moq: number;
  unit: string;
  image: string;
  description: string;
  inStock: boolean;
};

export type Category = {
  id: string;
  name: string;
  image: string;
  slug: string;
};

export async function getCategories(): Promise<Category[]> {
  try {
    const { data, error } = await supabase.from("products").select("category");
    if (error) throw error;
    const unique = [...new Set((data ?? []).map((r) => r.category))].filter(Boolean).sort() as string[];
    return unique.map((slug, i) => ({
      id: String(i + 1),
      slug,
      name: slugToName(slug),
      image: "",
    }));
  } catch {
    return [];
  }
}

export async function getProducts(search?: string): Promise<Product[]> {
  try {
    let query = supabase.from("products").select("*");
    if (search) query = query.ilike("name", `%${search}%`);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(rowToProduct);
  } catch {
    return [];
  }
}
