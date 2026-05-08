import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  wholesale_price: number;
  moq: number;
  unit: string;
  image: string;
  description: string;
  in_stock: boolean;
};
