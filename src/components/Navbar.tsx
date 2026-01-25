import { NavLink, useLocation } from "react-router-dom";
import { buildWhatsAppLink } from "../utils/whatsapp";


const SHOP_NAME = "Ashapura Mobile";
const TAGLINE = "Mobiles • Electronics • Repair";

function cn({ isActive }: { isActive: boolean }) {
  return isActive
    ? "text-black"
    : "text-zinc-600 hover:text-black";
}

export default function Navbar() {
  const location = useLocation();
  const waLink = buildWhatsAppLink(`Hi Lalit suthar, I want to inquire about products. (${location.pathname})`);

  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="min-w-0 ">
          <div className="flex justify-center items-center gap-2 mb-1">
             <img src="/src/assets/logo.png" alt="Ashapura Mobile Logo" className="h-19" />
          <p className="truncate text-lg font-semibold text-black">{SHOP_NAME}</p></div>
         
          
          <p className="truncate text-xs text-zinc-600">{TAGLINE}</p>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={cn} end>Home</NavLink>
          <NavLink to="/products" className={cn}>Products</NavLink>
          <NavLink to="/contact" className={cn}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border px-3 py-2 text-sm font-medium hover:bg-zinc-50 focus-visible:outline"
            aria-label="WhatsApp Inquiry"
            title="WhatsApp Inquiry"
          >
            WhatsApp
          </a>
          <a
            href="tel:+919950993697"
            className="rounded-xl bg-black px-3 py-2 text-sm font-medium text-white hover:bg-zinc-900 focus-visible:outline"
            aria-label="Call Now"
            title="Call Now"
          >
            Call
          </a>
        </div>
      </div>

      <nav className="mx-auto flex max-w-6xl items-center justify-around border-t px-4 py-2 text-sm md:hidden">
        <NavLink to="/" className={cn} end>Home</NavLink>
        <NavLink to="/products" className={cn}>Products</NavLink>
        <NavLink to="/contact" className={cn}>Contact</NavLink>
      </nav>
    </header>
  );
}
