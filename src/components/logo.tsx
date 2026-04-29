import Link from "next/link";

type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link href="/" className="brand-link" aria-label="moybil.ru">
      <img
        src="/logo.png"
        alt="moybil.ru logo"
        width={34}
        height={34}
        style={{ borderRadius: 10, objectFit: "cover", border: "1px solid #d9e7dd", background: "#fff" }}
      />
      {!compact ? (
        <span className="brand-text">
          moybil<span>.ru</span>
        </span>
      ) : null}
    </Link>
  );
}
