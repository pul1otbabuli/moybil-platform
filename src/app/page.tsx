import Link from "next/link";
import { tournaments } from "@/lib/mock-data";
import { Logo } from "@/components/logo";

export default function HomePage() {
  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section hero" style={{ marginBottom: 16 }}>
        <div style={{ marginBottom: 8 }}>
          <Logo compact />
        </div>
        <h1 className="title">Легкая платформа для бильярдных турниров</h1>
        <p className="muted">
          Турниры, сетка Single Elimination, результаты в реальном времени и видео-трансляции VK/YouTube в современном адаптивном интерфейсе.
        </p>
        <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
          <Link href="/organizer" className="btn btn-gold">
            Создать турнир
          </Link>
          <Link href="/ratings" className="btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>
            Смотреть рейтинги
          </Link>
          <Link href="/donate" className="btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>
            Пожертвовать
          </Link>
          <Link href="/support" className="btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>
            Техподдержка
          </Link>
        </div>
      </section>

      <section style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, gap: 10 }}>
          <h2 style={{ margin: 0 }}>Турниры</h2>
          <Link href="/organizer" style={{ color: "#2f7d32", fontWeight: 700 }}>
            + Создать турнир
          </Link>
        </div>
        <div className="grid grid-3">
          {tournaments.map((item) => (
            <article key={item.id} className="section">
              <p className="pill">{item.federation}</p>
              <h3 style={{ margin: "0 0 8px 0" }}>{item.title}</h3>
              <p className="muted">
                {item.city} - {item.date} - {item.organization}
              </p>
              <p className="muted">{item.participants.length} участников</p>
              <div style={{ padding: 10, borderRadius: 10, border: "1px solid #e2e8f0", background: "#f8fafc", marginBottom: 10 }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 12 }}>Трансляции</p>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {item.streams.length > 0 ? `${item.streams.length} активных потока` : "Трансляции пока не добавлены"}
                </p>
              </div>
              <Link href={`/tournaments/${item.slug}`} className="btn btn-primary">
                Открыть карточку
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section grid grid-2">
        <div>
          <p style={{ marginTop: 0, color: "#af891f", fontWeight: 700 }}>Sponsor spotlight</p>
          <h2 style={{ margin: "0 0 10px 0" }}>Генеральный спонсор: Промсвязьбанк</h2>
          <p className="muted">
            Промсвязьбанк поддерживает развитие бильярдного спорта, медиатрансляции турниров и цифровую инфраструктуру moybil.ru.
          </p>
        </div>
        <div className="gold-card">
          <p style={{ marginTop: 0 }}>PSB partnership:</p>
          <ul className="muted">
            <li>- официальный статус генерального спонсора</li>
            <li>- брендинг в карточках турниров и трансляциях</li>
            <li>- поддержка призового фонда</li>
          </ul>
        </div>
      </section>

      <section className="section" style={{ marginTop: 16 }}>
        <p className="subtitle">Bill4you Transfer</p>
        <h2 style={{ marginTop: 0 }}>Перенос рейтинга с Bill4you</h2>
        <p className="muted" style={{ marginBottom: 14 }}>
          Да, это можно реализовать: игрок отправляет заявку в техподдержку, подтверждает личность и профиль, после проверки мы переносим рейтинг в moybil.ru.
        </p>
        <div className="grid grid-2">
          <div style={{ border: "1px solid #d9e7dd", borderRadius: 12, padding: 12, background: "#f6fbf7" }}>
            <p style={{ marginTop: 0, fontWeight: 700 }}>Как работает проверка</p>
            <p className="muted" style={{ marginBottom: 0 }}>
              Ссылка на профиль Bill4you, документ/контакты, подтверждение клуба или организатора, ручная модерация.
            </p>
          </div>
          <div style={{ border: "1px solid #e7d4a1", borderRadius: 12, padding: 12, background: "#fff7dd" }}>
            <p style={{ marginTop: 0, fontWeight: 700 }}>Далее</p>
            <p className="muted" style={{ marginBottom: 10 }}>
              После подтверждения рейтинг начисляется в ваш профиль, а история фиксируется в журнале.
            </p>
            <Link href="/support" className="btn btn-primary">Подать заявку в техподдержку</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
