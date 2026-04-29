"use client";

import { FormEvent, useState } from "react";

export default function SupportPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("rating-transfer");
  const [billUrl, setBillUrl] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const ticket = {
      name,
      email,
      topic,
      billUrl,
      message,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("moybil_support_ticket", JSON.stringify(ticket));
    setDone("Заявка отправлена. Техподдержка свяжется с вами для подтверждения данных.");
  }

  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section" style={{ maxWidth: 760, margin: "0 auto" }}>
        <p className="subtitle">Support</p>
        <h1 className="title">Техподдержка</h1>
        <p className="muted">Здесь можно подать запрос на перенос рейтинга с Bill4you, корректировку профиля или помощь по турнирам.</p>

        <form onSubmit={onSubmit} style={{ marginTop: 14, display: "grid", gap: 12 }}>
          <label style={{ fontWeight: 600, fontSize: 14 }}>
            Имя
            <input value={name} onChange={(e) => setName(e.target.value)} required style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }} />
          </label>
          <label style={{ fontWeight: 600, fontSize: 14 }}>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }} />
          </label>
          <label style={{ fontWeight: 600, fontSize: 14 }}>
            Тема
            <select value={topic} onChange={(e) => setTopic(e.target.value)} style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}>
              <option value="rating-transfer">Перенос рейтинга с Bill4you</option>
              <option value="profile">Подтверждение профиля</option>
              <option value="tournament">Проблема с турниром</option>
            </select>
          </label>
          <label style={{ fontWeight: 600, fontSize: 14 }}>
            Ссылка на профиль Bill4you (если есть)
            <input value={billUrl} onChange={(e) => setBillUrl(e.target.value)} placeholder="https://..." style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }} />
          </label>
          <label style={{ fontWeight: 600, fontSize: 14 }}>
            Сообщение
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} required style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }} />
          </label>
          {done ? <p style={{ color: "#1f5a2a", fontWeight: 700 }}>{done}</p> : null}
          <button type="submit" className="btn btn-primary">Отправить заявку</button>
        </form>
      </section>
    </main>
  );
}
