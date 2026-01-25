import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Footer() {
  const phone = "+919664471637";
  const wa = buildWhatsAppLink("Hi, I want to inquire about mobiles/accessories.");

  return (
    <footer className="border-t bg-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold">Ashapur mobile</p>
          <p className="mt-2 text-sm text-zinc-600">
            Offline mobile & electronics store. Product showcase only — contact for price.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Contact</p>
          <div className="mt-2 space-y-1 text-sm text-zinc-700">
            <p>Phone: <a className="underline" href={`tel:${phone}`}>{phone}</a></p>
            <p>WhatsApp: <a className="underline" href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
            <p>Hours: Mon–Sun, 8:00 AM – 9:00 PM</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Address</p>
          <p className="mt-2 text-sm text-zinc-600">
            Main Bus stand Harji, Rajasthan 307030
          </p>
          <a
            className="mt-3 inline-block rounded-xl border px-3 py-2 text-sm font-medium hover:bg-zinc-50"
            href="https://maps.app.goo.gl/MjuKRLLgLq5gk8gR8"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps
          </a>
        </div>
      </div>

      <div className="border-t py-4 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Ashapura mobile. All rights reserved.
      </div>
    </footer>
  );
}
