import type { Product } from "../data/products";
import { buildWhatsAppLink } from "../utils/whatsapp";

type Props = {
  product: Product;
  onOpen: (p: Product) => void;
  phone: string;
};

export default function ProductCard({ product, onOpen, phone }: Props) {
  const title = product.name;
  const badge = product.category === "mobile" ? product.brand : product.type;

  const shortSpecs =
    product.category === "mobile"
      ? `${(product.specs as any).ram} • ${(product.specs as any).storage} • ${(product.specs as any).network}`
      : `${(product.specs as any).compatibility}`;

  const waLink = buildWhatsAppLink(
    `Hi, I'm interested in "${title}". Is it available? Please share price.`
  );

  return (
    <article className="card card-hover p-4 overflow-hidden rounded-2xl border bg-white shadow-sm hover:shadow-md transition">
      <button
        onClick={() => onOpen(product)}
        className="block w-full text-left"
        aria-label={`Open details for ${title}`}
      >
        <div className="relative">
          <img
            src={product.image}
            alt={title}
            className="h-44 w-full object-cover"
            loading="lazy"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-medium">
            {product.stockLabel}
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-sm font-semibold text-black">{title}</h3>
            <span className="shrink-0 rounded-full border px-2 py-1 text-xs text-zinc-700">
              {badge}
            </span>
          </div>

          <p className="mt-2 text-xs text-zinc-600 line-clamp-2">{shortSpecs}</p>

          <p className="mt-3 text-sm font-medium text-zinc-900">
            Contact for price
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {product.tags.slice(0, 3).map((t) => (
              <span key={t} className="rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-700">
                {t}
              </span>
            ))}
          </div>
        </div>
      </button>

      <div className="grid grid-cols-2 gap-2 p-4 pt-0">
        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-black px-3 py-2 text-center text-sm font-medium text-white hover:bg-zinc-900"
        >
          WhatsApp Inquiry
        </a>
        <a
          href={`tel:${phone}`}
          className="rounded-xl border px-3 py-2 text-center text-sm font-medium hover:bg-zinc-50"
        >
          Call Now
        </a>
      </div>
    </article>
  );
}
