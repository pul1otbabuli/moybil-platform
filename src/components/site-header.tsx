"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/logo";

const links = [
  { href: "/", label: "Главная" },
  { href: "/ratings", label: "Рейтинги" },
  { href: "/media", label: "Фото и видео" },
  { href: "/catalog", label: "Клубы и тренеры" },
  { href: "/organizer", label: "Кабинет организатора" },
  { href: "/support", label: "Техподдержка" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, background: "#fff", borderBottom: "1px solid #e5e7eb" }}>
      <div className="container" style={{ height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Logo />

        <nav style={{ display: "none", gap: 14, alignItems: "center" }} className="desktop-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href} style={{ color: "#334155", fontSize: 14 }}>
              {link.label}
            </Link>
          ))}
          <Link href="/register" className="btn">
            Регистрация
          </Link>
          <Link href="/login" className="btn">
            Вход
          </Link>
          <Link href="/donate" className="btn btn-gold">
            Пожертвовать
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          style={{ width: 40, height: 40, borderRadius: 8, border: "1px solid #cbd5e1", background: "#fff" }}
          aria-label="Открыть меню"
        >
          <span className="text-xl leading-none">{open ? "×" : "☰"}</span>
        </button>
      </div>

      {open && (
        <div style={{ borderTop: "1px solid #e5e7eb", background: "#fff" }}>
          <div className="container" style={{ display: "flex", flexDirection: "column", gap: 8, padding: "10px 16px" }}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ padding: "8px 10px", borderRadius: 8, color: "#334155", background: "#f8fafc" }}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} className="btn btn-gold">
              Вход
            </Link>
            <Link href="/register" onClick={() => setOpen(false)} className="btn">
              Регистрация
            </Link>
            <Link href="/support" onClick={() => setOpen(false)} className="btn">
              Техподдержка
            </Link>
            <Link href="/donate" onClick={() => setOpen(false)} className="btn btn-gold">
              Пожертвовать
            </Link>
          </div>
        </div>
      )}
      <style>{`@media (min-width: 768px){ .desktop-nav{display:flex !important;} header button[aria-label="Открыть меню"]{display:none;} }`}</style>
    </header>
  );
}
