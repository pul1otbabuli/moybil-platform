import Link from "next/link";
import { playerRatings } from "@/lib/mock-data";

export default function RatingsPage() {
  const players = [...playerRatings].sort((a, b) => b.points - a.points);
  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section">
        <p className="subtitle">Ranking</p>
        <h1 className="title">Рейтинги игроков</h1>
        <p className="muted">Общий рейтинг игроков с учетом результатов турниров сезона.</p>

        <div style={{ overflowX: "auto", marginTop: 14 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 680 }}>
            <thead>
              <tr style={{ textAlign: "left", fontSize: 12, textTransform: "uppercase", color: "#4b6354" }}>
                <th style={{ padding: "10px 8px", borderBottom: "1px solid #d9e7dd" }}>Место</th>
                <th style={{ padding: "10px 8px", borderBottom: "1px solid #d9e7dd" }}>Игрок</th>
                <th style={{ padding: "10px 8px", borderBottom: "1px solid #d9e7dd" }}>Клуб</th>
                <th style={{ padding: "10px 8px", borderBottom: "1px solid #d9e7dd" }}>Город</th>
                <th style={{ padding: "10px 8px", borderBottom: "1px solid #d9e7dd", textAlign: "right" }}>Очки</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player, idx) => (
                <tr key={player.name}>
                  <td style={{ padding: "10px 8px", borderBottom: "1px solid #edf4ef", color: "#1f5a2a", fontWeight: 700 }}>{idx + 1}</td>
                  <td style={{ padding: "10px 8px", borderBottom: "1px solid #edf4ef" }}>
                    <Link style={{ fontWeight: 700, color: "#1f5a2a" }} href={`/players/${player.id}`}>
                      {player.name}
                    </Link>
                  </td>
                  <td style={{ padding: "10px 8px", borderBottom: "1px solid #edf4ef" }}>{player.club}</td>
                  <td style={{ padding: "10px 8px", borderBottom: "1px solid #edf4ef" }}>{player.city}</td>
                  <td style={{ padding: "10px 8px", borderBottom: "1px solid #edf4ef", textAlign: "right", fontWeight: 700 }}>{player.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
