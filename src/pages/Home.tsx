import { Link } from "react-router-dom";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Home() {
  const waLink = buildWhatsAppLink("Hi, I want to inquire about mobiles/accessories. Please share available options.");

  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-medium text-zinc-600">Offline Mobile & Electronics Shop</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-black md:text-4xl">
              Ashapura Mobile
            </h1>
            <p className="mt-3 text-zinc-600">
              Mobiles • Accessories • Repair. Browse products and contact us for best price.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white hover:bg-zinc-900"
              >
                Browse Mobiles
              </Link>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border px-5 py-3 text-sm font-medium hover:bg-zinc-50"
              >
                WhatsApp Inquiry
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-600">
              <span className="rounded-full bg-zinc-100 px-3 py-1">Genuine Products</span>
              <span className="rounded-full bg-zinc-100 px-3 py-1">Best Offers</span>
              <span className="rounded-full bg-zinc-100 px-3 py-1">Fast Service</span>
            </div>
          </div>

          <div className="rounded-3xl border bg-zinc-50 p-6">
            <p className="text-sm font-semibold">Today’s Highlights</p>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-medium">Genuine Products</p>
                <p className="mt-1 text-sm text-zinc-600">Trusted brands with quality assurance.</p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-medium">Best Offers</p>
                <p className="mt-1 text-sm text-zinc-600">Great deals on mobiles & accessories.</p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-medium">Fast Service</p>
                <p className="mt-1 text-sm text-zinc-600">Quick repair & support at the shop.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold">Visit Our Store</p>
            <p className="text-sm text-zinc-600">Main bus stand, Harji, Jalore, 307030</p>
          </div>
          <a
            className="inline-flex w-fit items-center justify-center rounded-2xl border px-5 py-3 text-sm font-medium hover:bg-zinc-50"
            href="https://maps.app.goo.gl/MjuKRLLgLq5gk8gR8"
            target="_blank"
            rel="noreferrer"
          >
           Location
          </a>
        </div>
      </section>
    </main>
  );
}
