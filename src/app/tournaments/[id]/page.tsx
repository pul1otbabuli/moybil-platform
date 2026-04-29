"use client";

import { useMemo, useState } from "react";
import { TournamentBracket } from "@/components/tournament/tournament-bracket";
import { StreamPlayer } from "@/components/tournament/stream-player";
import { getTournamentBySlug } from "@/lib/mock-data";

type TabKey = "participants" | "bracket" | "results" | "streams";

const tabs: { key: TabKey; label: string }[] = [
  { key: "participants", label: "Participants" },
  { key: "bracket", label: "Bracket" },
  { key: "results", label: "Results" },
  { key: "streams", label: "Video streams" }
];

export default function TournamentPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<TabKey>("participants");
  const tournament = useMemo(() => getTournamentBySlug(params.id), [params.id]);

  if (!tournament) {
    return (
      <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
        <section className="section">
          <h1 className="title" style={{ fontSize: 28 }}>Турнир не найден</h1>
          <p className="muted">Проверьте ссылку или вернитесь на главную страницу.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section">
        <p className="subtitle">{tournament.federation}</p>
        <h1 className="title" style={{ textTransform: "capitalize" }}>{tournament.title}</h1>
        <p className="muted">{tournament.city} - {tournament.date} - {tournament.organization}</p>

        <div style={{ overflowX: "auto", marginTop: 14 }}>
          <div style={{ display: "inline-flex", minWidth: "100%", gap: 8, padding: 6, borderRadius: 12, background: "#f6fbf7" }}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={activeTab === tab.key ? "btn btn-primary" : "btn"}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 14, borderRadius: 12, border: "1px solid #d9e7dd", background: "#fff", padding: 16 }}>
          {activeTab === "participants" && (
            <ul className="grid grid-2">
              {tournament.participants.map((name) => (
                <li key={name} style={{ borderRadius: 10, background: "#f6fbf7", padding: "9px 11px" }}>
                  {name}
                </li>
              ))}
            </ul>
          )}

          {activeTab === "bracket" && (
            <TournamentBracket rounds={tournament.bracket} />
          )}

          {activeTab === "results" && (
            <div className="grid">
              {tournament.results.map((result) => (
                <p key={result.match} style={{ margin: 0, borderRadius: 10, background: "#f6fbf7", padding: "9px 11px" }}>
                  {result.match} - {result.score}
                </p>
              ))}
            </div>
          )}

          {activeTab === "streams" && (
            <div className="grid">
              <p style={{ margin: 0, fontWeight: 700 }}>Трансляции</p>
              <div className="grid grid-2">
                {tournament.streams.map((stream) => (
                  <StreamPlayer key={stream.id} title={stream.title} url={stream.url} />
                ))}
              </div>
              {tournament.streams.length === 0 ? <p className="muted">Трансляции пока не добавлены.</p> : null}
            </div>
          )}
        </div>

        <div style={{ marginTop: 14, borderRadius: 12, border: "1px solid #e7d4a1", background: "#fff7dd", padding: 14 }}>
          <p style={{ margin: "0 0 8px", fontWeight: 700 }}>Расписание</p>
          <ul className="grid">
            {tournament.schedule.map((item) => (
              <li key={`${item.time}-${item.event}`}>
                <span className="font-semibold">{item.time}</span> - {item.event}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
