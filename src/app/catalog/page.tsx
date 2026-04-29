import { clubs, coaches } from "@/lib/mock-data";

export default function CatalogPage() {
  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section" style={{ marginBottom: 16 }}>
        <p className="subtitle">Catalog</p>
        <h1 className="title">Каталог клубов и тренеров</h1>
        <p className="muted">Профили клубов, тренеров и площадок для подготовки и проведения турниров.</p>
      </section>

      <section style={{ marginBottom: 16 }}>
        <h2 style={{ marginTop: 0 }}>Клубы</h2>
        <div className="grid grid-3">
          {clubs.map((club) => (
            <article key={club.name} className="section">
              <h3 style={{ marginTop: 0 }}>{club.name}</h3>
              <p className="muted">{club.city}</p>
              <p className="muted">{club.tables} столов</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ marginTop: 0 }}>Тренеры</h2>
        <div className="grid grid-3">
          {coaches.map((coach) => (
            <article key={coach.name} className="section">
              <h3 style={{ marginTop: 0 }}>{coach.name}</h3>
              <p className="muted">{coach.experience}</p>
              <p className="muted">{coach.focus}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
