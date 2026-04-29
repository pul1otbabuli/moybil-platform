"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Role = "player" | "organizer";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("player");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const data = {
      role,
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("moybil_registration", JSON.stringify(data));
    setMessage(role === "organizer" ? "Организатор зарегистрирован. Можно перейти в кабинет." : "Игрок зарегистрирован. Профиль создан.");
    setTimeout(() => {
      router.push(role === "organizer" ? "/organizer" : "/ratings");
      router.refresh();
    }, 500);
  }

  return (
    <main className="container" style={{ paddingTop: 28, paddingBottom: 28 }}>
      <section className="section" style={{ maxWidth: 560, margin: "0 auto" }}>
        <p className="subtitle">Registration</p>
        <h1 className="title" style={{ fontSize: 28 }}>Регистрация</h1>
        <p className="muted">Выберите роль и создайте аккаунт игрока или организатора.</p>

        <form onSubmit={onSubmit} style={{ marginTop: 16, display: "grid", gap: 12 }}>
          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Роль
            <select value={role} onChange={(e) => setRole(e.target.value as Role)} style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}>
              <option value="player">Игрок</option>
              <option value="organizer">Организатор</option>
            </select>
          </label>

          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Имя
            <input value={name} onChange={(e) => setName(e.target.value)} required style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }} />
          </label>

          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }} />
          </label>

          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Пароль
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }} />
          </label>

          {message ? <p style={{ margin: 0, color: "#1f5a2a", fontWeight: 600 }}>{message}</p> : null}

          <button type="submit" className="btn btn-primary">
            Зарегистрироваться
          </button>
        </form>
      </section>
    </main>
  );
}
