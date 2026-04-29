"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function OrganizerPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [discipline, setDiscipline] = useState("Pool 8-ball");
  const [notes, setNotes] = useState("");
  const [streamTitle1, setStreamTitle1] = useState("Table 1 live");
  const [streamUrl1, setStreamUrl1] = useState("");
  const [streamTitle2, setStreamTitle2] = useState("Table 2 live");
  const [streamUrl2, setStreamUrl2] = useState("");
  const [message, setMessage] = useState("");

  async function publishTournament(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    setMessage("Турнир сохранен в демо-режиме. В следующей версии можно подключить БД и realtime.");
    setTitle("");
    setCity("");
    setDate("");
    setNotes("");
    setStreamUrl1("");
    setStreamUrl2("");
    router.push("/");
    router.refresh();
  }

  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section">
        <p className="subtitle">Organizer Panel</p>
        <h1 className="title">Кабинет организатора</h1>
        <p className="muted">Создание турнира, управление сеткой и внесение результатов в легком интерфейсе.</p>

        <form onSubmit={publishTournament} className="grid grid-2" style={{ marginTop: 16 }}>
          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Название турнира
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
              placeholder="Grand Prix 2026"
              required
            />
          </label>

          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Город
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
              placeholder="Moscow"
              required
            />
          </label>

          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Дата
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
              required
            />
          </label>

          <label style={{ fontSize: 14, fontWeight: 600 }}>
            Дисциплина
            <select
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
              style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
            >
              <option>Pool 8-ball</option>
              <option>Pool 9-ball</option>
              <option>Russian pyramid</option>
            </select>
          </label>

          <label style={{ fontSize: 14, fontWeight: 600, gridColumn: "1 / -1" }}>
            Правила и примечания
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
              rows={5}
              placeholder="Describe format, qualification stage and tie-break rules"
            />
          </label>

          <div style={{ gridColumn: "1 / -1" }}>
            <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700 }}>Трансляции</p>
            <div className="grid grid-2">
              <label style={{ fontSize: 14, fontWeight: 600 }}>
                Название трансляции #1
                <input
                  value={streamTitle1}
                  onChange={(e) => setStreamTitle1(e.target.value)}
                  style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
                  placeholder="Table 1 live"
                />
              </label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>
                URL #1 (YouTube или VK)
                <input
                  value={streamUrl1}
                  onChange={(e) => setStreamUrl1(e.target.value)}
                  style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>
                Название трансляции #2
                <input
                  value={streamTitle2}
                  onChange={(e) => setStreamTitle2(e.target.value)}
                  style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
                  placeholder="Table 2 live"
                />
              </label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>
                URL #2 (YouTube или VK)
                <input
                  value={streamUrl2}
                  onChange={(e) => setStreamUrl2(e.target.value)}
                  style={{ marginTop: 6, width: "100%", borderRadius: 10, border: "1px solid #c5d7ca", padding: "10px 12px" }}
                  placeholder="https://vkvideo.ru/video-..."
                />
              </label>
            </div>
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            {message ? <p style={{ color: "#1f5a2a", fontWeight: 600 }}>{message}</p> : null}
            <button type="submit" className="btn btn-primary">
              Сохранить турнир
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
