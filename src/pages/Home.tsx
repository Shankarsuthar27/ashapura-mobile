import { Link } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildWhatsAppLink } from "../utils/whatsapp";

type Slide = {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
};

function ImageCarousel({
  slides,
  autoPlayMs = 3500,
}: {
  slides: Slide[];
  autoPlayMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const total = slides.length;

  const goTo = (i: number) => {
    const next = (i + total) % total;
    setIndex(next);
  };

  useEffect(() => {
    if (paused || total <= 1) return;

    timerRef.current = window.setInterval(() => {
      setIndex((p) => (p + 1) % total);
    }, autoPlayMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [paused, total, autoPlayMs]);

  const trackStyle = useMemo(
    () => ({ transform: `translateX(-${index * 100}%)` }),
    [index]
  );

  return (
    <div
      className="group relative overflow-hidden rounded-3xl border bg-white shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-out"
        style={trackStyle}
      >
        {slides.map((s, i) => (
          <div key={s.src} className="w-full flex-none">
            <div className="relative h-56 sm:h-64 md:h-72">
              <img
                src={s.src}
                alt={s.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-4 text-white">
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="text-sm opacity-90">{s.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-white/70 px-3 py-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 w-2 rounded-full ${
              i === index ? "bg-black" : "bg-black/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const waLink = buildWhatsAppLink(
    "Hi, I want to inquire about mobiles/accessories. Please share available options."
  );

  const slides: Slide[] = [
    {
      
      src: "WhatsApp Image 2026-01-25 at 11.59.14 AM (1).jpeg",
      alt: "Mobiles",
      title: "Latest Smartphones",
      subtitle: "Top brands with best offers",
    },
    {
      src: "WhatsApp Image 2026-01-25 at 11.59.13 AM.jpeg",
      alt: "All Mobile",
      title: "All Mobile",
      subtitle: "Smartphone,Top brands with best offers",
    },
    {
      src: "WhatsApp Image 2026-01-25 at 11.59.40 AM.jpeg",
      alt: "",
      title: "Fast Service",
      subtitle: "Quick repair support",
    },
  ];

  const gallery = [
    "WhatsApp Image 2026-01-25 at 12.00.16 PM (1).jpeg",
    "WhatsApp Image 2026-01-25 at 12.00.16 PM.jpeg",
    "WhatsApp Image 2026-01-25 at 12.00.17 PM.jpeg",
    "WhatsApp Image 2026-01-25 at 11.59.17 AM.jpeg",
  ];

  return (
    <main>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-medium text-zinc-600">
              Offline Mobile & Electronics Shop
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Ashapura Mobile
            </h1>
            <p className="mt-3 text-zinc-600">
              Mobiles • Accessories • Repair
            </p>

            <div className="mt-6 flex gap-3">
              <Link
                to="/products"
                className="rounded-2xl bg-black px-5 py-3 text-sm text-white"
              >
                Browse Mobiles
              </Link>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border px-5 py-3 text-sm"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </div>

          <ImageCarousel slides={slides} />
        </div>
      </section>

      {/* 🔥 MIDDLE HORIZONTAL PHOTOS */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl font-semibold">Shop Highlights</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((src) => (
              <div
                key={src}
                className="overflow-hidden rounded-3xl border"
              >
                <div className="aspect-[4/3]">
                  <img
                    src={src}
                    alt="Gallery"
                    className="h-full w-full object-cover transition hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="border-y bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row md:justify-between">
          <div>
            <p className="text-sm font-semibold">Visit Our Store</p>
            <p className="text-sm text-zinc-600">
              Main bus stand, Harji, Jalore
            </p>
          </div>
          <a
            href="https://maps.app.goo.gl/MjuKRLLgLq5gk8gR8"
            target="_blank"
            rel="noreferrer"
            className="mt-4 md:mt-0 rounded-2xl border px-5 py-3 text-sm"
          >
            Location
          </a>
        </div>
      </section>
    </main>
  );
}
