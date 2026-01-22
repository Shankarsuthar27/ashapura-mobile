import { useState } from "react";
import { buildWhatsAppLink } from "../utils/whatsapp";

const PHONE = "+919950993697"; // <-- change
const ADDRESS = "Main Bus stand Harji, Rajasthan 307030"; // <-- change

export default function ContactPage() {
  const [name, setName] = useState("");
  const [product, setProduct] = useState("");
  const [message, setMessage] = useState("");

  const waLink = buildWhatsAppLink("Hi, I want to inquire about mobiles/accessories.");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text =
      `Hi, my name is ${name || "—"}. ` +
      `I'm interested in "${product || "—"}". ` +
      `Message: ${message || "—"} ` +
      `Please share availability and price.`;

    window.open(buildWhatsAppLink(text), "_blank", "noreferrer");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <section className="rounded-3xl border bg-white p-6">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Call or WhatsApp for quick response.
          </p>

          <div className="mt-5 space-y-2 text-sm text-zinc-700">
            <p>
              Phone: <a className="underline" href={`tel:${PHONE}`}>{PHONE}</a>
            </p>
            <p>
              WhatsApp:{" "}
              <a className="underline" href={waLink} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </p>
            <p>Address: {ADDRESS}</p>
            <p>Hours: Mon–Sun, 8:00 AM – 9:00 PM</p>
          </div>

          <div className="mt-6">
            <a
              href="https://maps.app.goo.gl/MjuKRLLgLq5gk8gR8"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-2xl border px-5 py-3 text-sm font-medium hover:bg-zinc-50"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=ShriAshapuraMobileharji&output=embed"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </section>

        <section className="rounded-3xl border bg-white p-6">
          <h3 className="text-xl font-semibold">Quick Inquiry Form</h3>
          <p className="mt-1 text-sm text-zinc-600">
            This form opens WhatsApp with your message (no backend).
          </p>

          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            <div>
              <label className="text-sm font-medium">Your Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-2xl border px-4 py-2 text-sm"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Product</label>
              <input
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="mt-1 w-full rounded-2xl border px-4 py-2 text-sm"
                placeholder="e.g., Samsung A15 / Type-C Cable"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full rounded-2xl border px-4 py-2 text-sm"
                placeholder="Availability, color, variant, etc."
                rows={4}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white hover:bg-zinc-900"
            >
              Send on WhatsApp
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
