import { useMemo, useState } from "react";
import type { Product } from "../data/products";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

const PHONE = "+919950993697"; // <-- change

type Tab = "mobile" | "accessory";

export default function ProductsPage() {
  const [tab, setTab] = useState<Tab>("mobile");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<Product | null>(null);

  const mobileBrands = ["All", "Samsung", "Redmi", "Realme", "Vivo", "Oppo", "Apple"];
  const accessoryTypes = ["All", "Earphones", "Charger", "Cable", "Cover", "Powerbank"];

  const filtered = useMemo(() => {
    const base = products.filter((p) => p.category === tab);

    const q = search.trim().toLowerCase();
    const bySearch = q
      ? base.filter((p) => {
          const key = `${p.name} ${p.brand ?? ""} ${p.type ?? ""}`.toLowerCase();
          return key.includes(q);
        })
      : base;

    const byFilter =
      filter === "All"
        ? bySearch
        : bySearch.filter((p) => (tab === "mobile" ? p.brand === filter : p.type === filter));

    return byFilter;
  }, [tab, search, filter]);

  const filterOptions = tab === "mobile" ? mobileBrands : accessoryTypes;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Products</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Browse items. Price: <span className="font-medium">Contact for price</span>.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex rounded-2xl border p-1">
            <button
              className={`rounded-2xl px-4 py-2 text-sm font-medium ${
                tab === "mobile" ? "bg-black text-white" : "text-zinc-700 hover:bg-zinc-50"
              }`}
              onClick={() => {
                setTab("mobile");
                setFilter("All");
              }}
            >
              Mobiles
            </button>
            <button
              className={`rounded-2xl px-4 py-2 text-sm font-medium ${
                tab === "accessory" ? "bg-black text-white" : "text-zinc-700 hover:bg-zinc-50"
              }`}
              onClick={() => {
                setTab("accessory");
                setFilter("All");
              }}
            >
              Accessories
            </button>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name/brand..."
            className="w-full rounded-2xl border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20 sm:w-64"
            aria-label="Search products"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-2xl border px-4 py-2 text-sm"
            aria-label="Filter products"
          >
            {filterOptions.map((opt) => (
              <option key={opt} value={opt}>
                {tab === "mobile" ? `Brand: ${opt}` : `Type: ${opt}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} phone={PHONE} onOpen={setSelected} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-sm text-zinc-600">No products found. Try another search/filter.</p>
      )}

      <ProductModal product={selected} onClose={() => setSelected(null)} phone={PHONE} />
    </main>
  );
}
