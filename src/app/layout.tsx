import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Playfair_Display, Manrope } from "next/font/google";

const headingFont = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
});

const bodyFont = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "moybil.ru",
  description: "Веб-платформа для проведения бильярдных турниров"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <div className="bg-mesh" />
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-orb orb-3" />
        <div className="bg-line line-1" />
        <div className="bg-line line-2" />
        <style>{`
          * { box-sizing: border-box; }
          html, body { margin: 0; padding: 0; font-family: var(--font-body), Segoe UI, Arial, sans-serif; background: radial-gradient(circle at top right, #f6faf6, #edf4ef 38%, #e9f1ec 78%); color: #10231a; }
          body { position: relative; overflow-x: hidden; }
          a { color: inherit; text-decoration: none; }
          .container { max-width: 1160px; margin: 0 auto; padding: 0 18px; }
          .section { background: linear-gradient(180deg, #ffffff, #fbfdfb); border: 1px solid #d9e7dd; border-radius: 18px; box-shadow: 0 20px 54px rgba(9, 30, 17, 0.11); padding: 22px; backdrop-filter: blur(1.5px); animation: reveal .55s ease both; }
          .title { font-family: var(--font-heading), Georgia, serif; font-size: 34px; margin: 0; letter-spacing: -0.02em; }
          .subtitle { color: #2f7d32; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 8px; }
          .muted { color: #466152; }
          .btn { display: inline-block; padding: 10px 14px; border-radius: 10px; font-weight: 700; border: 1px solid #c5d7ca; background: #fff; cursor: pointer; transition: .2s ease; }
          .btn:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(24, 52, 32, 0.12); }
          .btn-primary { background: linear-gradient(180deg, #2f7d32, #255f28); border-color: #255f28; color: #fff; }
          .btn-gold { background: linear-gradient(180deg, #d8b44a, #bf9834); border-color: #bf9834; color: #1c1608; }
          .grid { display: grid; gap: 12px; }
          .pill { display: inline-block; padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; border: 1px solid #d9e7dd; background: #f6fbf7; color: #295e33; }
          .brand-link { display: inline-flex; align-items: center; gap: 10px; }
          .brand-text { font-size: 21px; font-weight: 800; color: #1f5a2a; letter-spacing: -0.02em; }
          .brand-text span { color: #af891f; }
          .hero { background: radial-gradient(circle at 20% 10%, rgba(255,255,255,.18), transparent 35%), linear-gradient(135deg, #184c24, #2f7d32 55%, #3f8e49); color: #fff; border: 1px solid #2f7d32; position: relative; overflow: hidden; }
          .hero .muted { color: #e9f3eb; }
          .hero::after { content: ""; position: absolute; right: -80px; top: -80px; width: 240px; height: 240px; border-radius: 999px; background: radial-gradient(circle, rgba(216,180,74,.35), rgba(216,180,74,0)); pointer-events: none; }
          .hero::before { content: ""; position: absolute; inset: 0; background: linear-gradient(120deg, rgba(255,255,255,.08), transparent 30%, rgba(216,180,74,.12)); pointer-events: none; }
          .gold-card { border: 1px solid #e7d4a1; background: linear-gradient(180deg, #fff7dd, #f7e8bc); border-radius: 14px; padding: 14px; }
          .bg-mesh { position: fixed; inset: 0; z-index: -2; background-image: linear-gradient(rgba(47,125,50,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(47,125,50,.06) 1px, transparent 1px); background-size: 34px 34px; mask-image: radial-gradient(circle at center, black 20%, transparent 85%); opacity: .26; animation: meshMove 18s linear infinite; pointer-events: none; }
          .bg-orb { position: fixed; border-radius: 999px; z-index: -1; filter: blur(2px); opacity: .5; pointer-events: none; animation: float 14s ease-in-out infinite; }
          .orb-1 { width: 380px; height: 380px; left: -120px; top: 120px; background: radial-gradient(circle, rgba(47,125,50,.24), rgba(47,125,50,0)); }
          .orb-2 { width: 340px; height: 340px; right: -110px; top: 280px; background: radial-gradient(circle, rgba(191,152,52,.23), rgba(191,152,52,0)); animation-delay: -4s; }
          .orb-3 { width: 460px; height: 460px; left: 30%; bottom: -200px; background: radial-gradient(circle, rgba(31,90,42,.18), rgba(31,90,42,0)); animation-delay: -8s; }
          .bg-line { position: fixed; width: 1px; height: 46vh; top: 0; z-index: -1; pointer-events: none; background: linear-gradient(to bottom, rgba(191,152,52,0), rgba(191,152,52,.45), rgba(191,152,52,0)); animation: drift 11s ease-in-out infinite; }
          .line-1 { left: 14%; animation-delay: -2s; }
          .line-2 { right: 16%; animation-delay: -6s; }
          @keyframes float { 0%,100% { transform: translateY(0px) translateX(0px); } 50% { transform: translateY(-16px) translateX(10px); } }
          @keyframes reveal { from { opacity: .85; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes drift { 0%,100% { transform: translateY(-8vh); opacity: .35; } 50% { transform: translateY(72vh); opacity: .7; } }
          @keyframes meshMove { 0% { transform: translateY(0); } 100% { transform: translateY(34px); } }
          @media (min-width: 900px) { .grid-3 { grid-template-columns: repeat(3, minmax(0,1fr)); } .grid-2 { grid-template-columns: repeat(2, minmax(0,1fr)); } }
        `}</style>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}