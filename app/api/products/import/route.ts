import { NextRequest } from "next/server";
import { supabase, type ProductRow } from "@/lib/supabase";
import type { Product } from "@/lib/data";

function productToRow(p: Product): ProductRow {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category,
    price: p.price,
    wholesale_price: p.wholesalePrice,
    moq: p.moq,
    unit: p.unit,
    image: p.image,
    description: p.description,
    in_stock: p.inStock,
  };
}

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

export async function GET() {
  const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json((data ?? []).map(rowToProduct));
}

export async function POST(request: NextRequest) {
  const incoming: Product[] = await request.json();

  const { data: existing } = await supabase.from("products").select("slug");
  const existingSlugs = new Set((existing ?? []).map((r) => r.slug));

  const fresh = incoming.filter((p) => !existingSlugs.has(p.slug)).map(productToRow);

  if (fresh.length === 0) {
    return Response.json({ imported: 0, skipped: incoming.length });
  }

  const { error } = await supabase.from("products").insert(fresh);
  if (error) return Response.json({ error: error.message }, { status: 500 });

  return Response.json({ imported: fresh.length, skipped: incoming.length - fresh.length });
}

export async function DELETE() {
  const { error } = await supabase.from("products").delete().neq("id", "");
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
