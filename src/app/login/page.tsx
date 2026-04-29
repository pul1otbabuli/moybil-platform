"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("organizer");
  const [password, setPassword] = useState("organizer123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    if (username !== "organizer" || password !== "organizer123") {
      setError("Неверный логин или пароль.");
      setLoading(false);
      return;
    }

    router.push("/organizer");
    router.refresh();
  }

  return (
    <main className="container" style={{ paddingTop: 28, paddingBottom: 28 }}>
      <section className="section" style={{ maxWidth: 460, margin: "0 auto" }}>
        <p className="subtitle">Access</p>
        <h1 className="title" style={{ fontSize: 28 }}>Вход в систему</h1>
        <p className="muted">Для доступа к кабинету организатора.</p>
        <p className="muted" style={{ marginTop: 4 }}>
          Нет аккаунта? <Link href="/register" style={{ color: "#1f5a2a", fontWeight: 700 }}>Зарегистрироваться</Link>
        </p>

        <form onSubmit={onSubmit} style={{ marginTop: 16, display: "grid", gap: 12 }}>
          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Логин
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
            />
          </label>
          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Пароль
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
            />
          </label>

          {error ? <p style={{ margin: 0, color: "#b42318" }}>{error}</p> : null}

          <button
            disabled={loading}
            type="submit"
            className="btn btn-gold"
            style={{ width: "100%" }}
          >
            {loading ? "Входим..." : "Войти"}
          </button>
        </form>
      </section>
    </main>
  );
}
