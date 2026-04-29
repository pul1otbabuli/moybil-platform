import { BracketRound } from "@/lib/types";

type Props = {
  rounds: BracketRound[];
};

export function TournamentBracket({ rounds }: Props) {
  if (!rounds.length) {
    return <p className="muted">Bracket is not generated yet.</p>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <div className="grid" style={{ minWidth: 760, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {rounds.map((round) => (
          <div key={round.title} style={{ borderRadius: 12, border: "1px solid #d9e7dd", background: "#f6fbf7", padding: 12 }}>
            <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, color: "#1f5a2a", textTransform: "uppercase" }}>{round.title}</h3>
            <div className="grid">
              {round.matches.map((match) => (
                <article key={match.id} style={{ borderRadius: 10, border: "1px solid #c5d7ca", background: "#fff", padding: 10 }}>
                  <p style={{ margin: "0 0 4px" }}>{match.player1}</p>
                  <p style={{ margin: "0 0 6px" }}>{match.player2}</p>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#466152" }}>{match.score ?? "TBD"}</p>
                  {match.winner ? <p style={{ margin: "4px 0 0", fontSize: 12, color: "#1f5a2a" }}>Winner: {match.winner}</p> : null}
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
