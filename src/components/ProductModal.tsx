import type { Product } from "../data/products";
import { buildWhatsAppLink } from "../utils/whatsapp";

type Props = {
  product: Product | null;
  onClose: () => void;
  phone: string;
};

export default function ProductModal({ product, onClose, phone }: Props) {
  if (!product) return null;

  const badge = product.category === "mobile" ? product.brand : product.type;

  const fullSpecs =
    product.category === "mobile"
      ? [
          `RAM: ${(product.specs as any).ram}`,
          `Storage: ${(product.specs as any).storage}`,
          `Network: ${(product.specs as any).network}`,
        ]
      : [`Compatibility: ${(product.specs as any).compatibility}`];

  const waLink = buildWhatsAppLink(
    `Hi, I'm interested in "${product.name}". Is it available? Please share price.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Product details"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b p-4">
          <div className="min-w-0">
            <p className="truncate text-base font-semibold">{product.name}</p>
            <p className="text-xs text-zinc-600">{badge} • {product.stockLabel}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border px-3 py-1.5 text-sm hover:bg-zinc-50"
            aria-label="Close modal"
          >
            Close
          </button>
        </div>

        <div className="grid gap-4 p-4 md:grid-cols-2">
          <img
            src={product.image}
            alt={product.name}
            className="h-64 w-full rounded-2xl object-cover"
          />

          <div>
            <p className="text-sm font-medium text-zinc-900">Contact for price</p>

            <div className="mt-3">
              <p className="text-sm font-semibold">Specs</p>
              <ul className="mt-2 list-disc pl-5 text-sm text-zinc-700">
                {fullSpecs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold">Tags</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.tags.map((t) => (
                  <span key={t} className="rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-700">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-black px-3 py-2 text-center text-sm font-medium text-white hover:bg-zinc-900"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${phone}`}
                className="rounded-xl border px-3 py-2 text-center text-sm font-medium hover:bg-zinc-50"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
