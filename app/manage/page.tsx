"use client";

import { useCallback, useRef, useState } from "react";
import * as XLSX from "xlsx";
import type { Product } from "@/lib/data";

type ParsedRow = {
  name: string;
  category: string;
  image: string;
  description: string;
  price: number;
};

function toSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

function normaliseKey(s: string) {
  return s.toLowerCase().replace(/[\s_-]/g, "");
}

const KEY_MAP: Record<string, keyof ParsedRow> = {
  product: "name",
  name: "name",
  productname: "name",
  title: "name",
  category: "category",
  cat: "category",
  type: "category",
  image: "image",
  imageurl: "image",
  img: "image",
  imgurl: "image",
  photo: "image",
  photourl: "image",
  description: "description",
  desc: "description",
  details: "description",
  price: "price",
  retailprice: "price",
  cost: "price",
  amount: "price",
};

function parseSheet(file: File): Promise<{ rows: ParsedRow[]; error?: string }> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const wb = XLSX.read(data, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const raw: unknown[][] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

        if (raw.length < 2) return resolve({ rows: [], error: "Sheet is empty or has no data rows." });

        const headers = (raw[0] as string[]).map((h) => normaliseKey(String(h)));
        const colIndex: Partial<Record<keyof ParsedRow, number>> = {};

        headers.forEach((h, i) => {
          const mapped = KEY_MAP[h];
          if (mapped && colIndex[mapped] === undefined) colIndex[mapped] = i;
        });

        if (colIndex.name === undefined) return resolve({ rows: [], error: "Could not find a 'Product' column." });
        if (colIndex.price === undefined) return resolve({ rows: [], error: "Could not find a 'Price' column." });

        const rows: ParsedRow[] = [];
        for (let r = 1; r < raw.length; r++) {
          const row = raw[r] as unknown[];
          const name = String(row[colIndex.name!] ?? "").trim();
          if (!name) continue;

          const rawPrice = row[colIndex.price!];
          const price = parseFloat(String(rawPrice).replace(/[^0-9.]/g, ""));
          if (isNaN(price)) continue;

          rows.push({
            name,
            category: colIndex.category !== undefined ? String(row[colIndex.category] ?? "").trim() : "",
            image: colIndex.image !== undefined ? String(row[colIndex.image] ?? "").trim() : "",
            description: colIndex.description !== undefined ? String(row[colIndex.description] ?? "").trim() : "",
            price,
          });
        }

        resolve({ rows });
      } catch {
        resolve({ rows: [], error: "Failed to parse the file. Make sure it is a valid .xlsx or .xls file." });
      }
    };
    reader.readAsArrayBuffer(file);
  });
}

function rowToProduct(row: ParsedRow, index: number): Product {
  const slug = toSlug(row.name);
  return {
    id: `imported-${Date.now()}-${index}`,
    slug: slug || `product-${Date.now()}-${index}`,
    name: row.name,
    category: toSlug(row.category) || "imported",
    price: row.price,
    wholesalePrice: parseFloat((row.price * 0.75).toFixed(2)),
    moq: 1,
    unit: "unit",
    image: row.image,
    description: row.description,
    inStock: true,
  };
}

type Status = { type: "success" | "error"; message: string } | null;

export default function ManagePage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const [importedProducts, setImportedProducts] = useState<Product[]>([]);
  const [loadingExisting, setLoadingExisting] = useState(false);
  const [tab, setTab] = useState<"import" | "existing">("import");

  const loadExisting = useCallback(async () => {
    setLoadingExisting(true);
    try {
      const res = await fetch("/api/products/import");
      const data = await res.json();
      setImportedProducts(data);
    } catch {
      setImportedProducts([]);
    } finally {
      setLoadingExisting(false);
    }
  }, []);

  const handleFile = async (file: File) => {
    setFileName(file.name);
    setParseError(null);
    setStatus(null);
    setRows([]);
    const { rows: parsed, error } = await parseSheet(file);
    if (error) {
      setParseError(error);
    } else {
      setRows(parsed);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleImport = async () => {
    if (!rows.length) return;
    setImporting(true);
    setStatus(null);
    try {
      const seenSlugs = new Map<string, number>();
      const products = rows.map((r, i) => {
        const p = rowToProduct(r, i);
        const base = p.slug;
        const count = (seenSlugs.get(base) ?? 0) + 1;
        seenSlugs.set(base, count);
        if (count > 1) p.slug = `${base}-${count}`;
        return p;
      });
      const res = await fetch("/api/products/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(products),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({
          type: "success",
          message: `Imported ${data.imported} product${data.imported !== 1 ? "s" : ""}${data.skipped ? ` (${data.skipped} skipped — already exist)` : ""}.`,
        });
        setRows([]);
        setFileName(null);
      } else {
        setStatus({ type: "error", message: `Import failed: ${data.error ?? res.statusText}` });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please try again." });
    } finally {
      setImporting(false);
    }
  };

  const handleClearAll = async () => {
    if (!confirm("This will remove all imported products. Are you sure?")) return;
    await fetch("/api/products/import", { method: "DELETE" });
    setImportedProducts([]);
    setStatus({ type: "success", message: "All imported products cleared." });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      {/* Header */}
      <header className="bg-[#284734] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Palmyra Food" className="h-8 w-auto brightness-0 invert" />
          <div>
            <p className="text-[#DFECE1] text-xs font-semibold uppercase tracking-widest">Admin</p>
            <h1 className="text-lg font-bold leading-tight">Product Manager</h1>
          </div>
        </div>
        <a href="/" className="text-[#DFECE1] text-sm hover:text-white transition-colors">
          ← Back to site
        </a>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-[#E8E6DD] p-1 rounded-xl w-fit">
          <button
            onClick={() => setTab("import")}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === "import" ? "bg-white text-[#141413] shadow-sm" : "text-[#3D3D3D] hover:text-[#141413]"
            }`}
          >
            Import Products
          </button>
          <button
            onClick={() => { setTab("existing"); loadExisting(); }}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === "existing" ? "bg-white text-[#141413] shadow-sm" : "text-[#3D3D3D] hover:text-[#141413]"
            }`}
          >
            Manage Imported
          </button>
        </div>

        {/* Status banner */}
        {status && (
          <div
            className={`mb-6 px-5 py-3 rounded-xl text-sm font-medium ${
              status.type === "success"
                ? "bg-[#DFECE1] text-[#1F3528]"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {status.message}
          </div>
        )}

        {tab === "import" && (
          <div className="space-y-8">
            {/* Instructions */}
            <div className="bg-white border border-[#E7E7E7] rounded-2xl p-6">
              <h2 className="font-semibold text-[#141413] mb-3">Excel File Format</h2>
              <p className="text-sm text-[#3D3D3D] mb-4">
                Your spreadsheet&apos;s first row should be column headers. Required columns are <strong>Product</strong> and{" "}
                <strong>Price</strong>. Optional columns are <strong>Category</strong>, <strong>Image</strong> (URL), and <strong>Description</strong>.
              </p>
              <div className="overflow-x-auto">
                <table className="text-xs w-full border-collapse">
                  <thead>
                    <tr className="bg-[#E8E6DD]">
                      {["Product", "Category", "Image", "Description", "Price"].map((h) => (
                        <th key={h} className="px-4 py-2 text-left font-semibold text-[#141413] border border-[#E7E7E7]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-2 border border-[#E7E7E7] text-[#3D3D3D]">Basmati Rice 5kg</td>
                      <td className="px-4 py-2 border border-[#E7E7E7] text-[#3D3D3D]">Grains &amp; Pulses</td>
                      <td className="px-4 py-2 border border-[#E7E7E7] text-[#83705C]">https://example.com/rice.jpg</td>
                      <td className="px-4 py-2 border border-[#E7E7E7] text-[#83705C]">Premium aged basmati rice</td>
                      <td className="px-4 py-2 border border-[#E7E7E7] text-[#3D3D3D]">12.99</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-[#284734]/40 rounded-2xl p-12 text-center cursor-pointer hover:border-[#284734] hover:bg-[#DFECE1]/30 transition-colors"
            >
              <div className="w-14 h-14 bg-[#DFECE1] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[#284734]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <p className="font-semibold text-[#141413] mb-1">
                {fileName ? fileName : "Drop your Excel file here"}
              </p>
              <p className="text-sm text-[#83705C]">
                {fileName ? "Click to choose a different file" : "or click to browse — .xlsx or .xls"}
              </p>
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                  e.target.value = "";
                }}
              />
            </div>

            {/* Parse error */}
            {parseError && (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-5 py-3 text-sm">
                {parseError}
              </div>
            )}

            {/* Preview */}
            {rows.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-[#141413]">
                    Preview — {rows.length} product{rows.length !== 1 ? "s" : ""} found
                  </h2>
                  <button
                    onClick={handleImport}
                    disabled={importing}
                    className="bg-[#284734] text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-[#1F3528] transition-colors disabled:opacity-50"
                  >
                    {importing ? "Importing…" : `Import ${rows.length} product${rows.length !== 1 ? "s" : ""}`}
                  </button>
                </div>

                <div className="bg-white border border-[#E7E7E7] rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-[#E8E6DD]">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold text-[#141413] w-16">Image</th>
                          <th className="px-4 py-3 text-left font-semibold text-[#141413]">Product</th>
                          <th className="px-4 py-3 text-left font-semibold text-[#141413]">Category</th>
                          <th className="px-4 py-3 text-left font-semibold text-[#141413]">Description</th>
                          <th className="px-4 py-3 text-left font-semibold text-[#141413] w-24">Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr key={i} className="border-t border-[#E7E7E7] hover:bg-[#FAF9F5]">
                            <td className="px-4 py-3">
                              {row.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={row.image}
                                  alt=""
                                  className="w-12 h-12 object-cover rounded-lg bg-[#E8E6DD]"
                                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                                />
                              ) : (
                                <div className="w-12 h-12 bg-[#E8E6DD] rounded-lg" />
                              )}
                            </td>
                            <td className="px-4 py-3 font-medium text-[#141413]">{row.name}</td>
                            <td className="px-4 py-3 text-[#83705C]">{row.category || "—"}</td>
                            <td className="px-4 py-3 text-[#83705C] max-w-xs truncate">{row.description || "—"}</td>
                            <td className="px-4 py-3 font-semibold text-[#284734]">£{row.price.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "existing" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-[#141413]">
                {loadingExisting ? "Loading…" : `${importedProducts.length} imported product${importedProducts.length !== 1 ? "s" : ""}`}
              </h2>
              {importedProducts.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="text-red-600 border border-red-200 px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-50 transition-colors"
                >
                  Clear all imported
                </button>
              )}
            </div>

            {importedProducts.length === 0 && !loadingExisting ? (
              <div className="text-center py-20 text-[#83705C]">
                <p className="text-lg font-medium mb-2">No imported products yet</p>
                <p className="text-sm">Switch to &quot;Import Products&quot; to add some.</p>
              </div>
            ) : (
              <div className="bg-white border border-[#E7E7E7] rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-[#E8E6DD]">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-[#141413] w-16">Image</th>
                        <th className="px-4 py-3 text-left font-semibold text-[#141413]">Product</th>
                        <th className="px-4 py-3 text-left font-semibold text-[#141413]">Category</th>
                        <th className="px-4 py-3 text-left font-semibold text-[#141413]">Description</th>
                        <th className="px-4 py-3 text-left font-semibold text-[#141413] w-24">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importedProducts.map((p) => (
                        <tr key={p.id} className="border-t border-[#E7E7E7] hover:bg-[#FAF9F5]">
                          <td className="px-4 py-3">
                            {p.image?.startsWith("http") ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={p.image}
                                alt=""
                                className="w-12 h-12 object-cover rounded-lg bg-[#E8E6DD]"
                                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                              />
                            ) : (
                              <div className="w-12 h-12 bg-[#E8E6DD] rounded-lg" />
                            )}
                          </td>
                          <td className="px-4 py-3 font-medium text-[#141413]">{p.name}</td>
                          <td className="px-4 py-3 text-[#83705C]">{p.category || "—"}</td>
                          <td className="px-4 py-3 text-[#83705C] max-w-xs truncate">{p.description || "—"}</td>
                          <td className="px-4 py-3 font-semibold text-[#284734]">£{p.price.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
