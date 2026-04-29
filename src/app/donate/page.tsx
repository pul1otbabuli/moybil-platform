export default function DonatePage() {
  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section" style={{ maxWidth: 760, margin: "0 auto" }}>
        <p className="subtitle">Donate</p>
        <h1 className="title">Поддержать проект</h1>
        <p className="muted">
          Ваши пожертвования помогают развивать платформу, поддерживать трансляции и запускать новые турниры.
        </p>

        <div className="grid grid-2" style={{ marginTop: 14 }}>
          <div style={{ border: "1px solid #d9e7dd", borderRadius: 12, padding: 14, background: "#f6fbf7" }}>
            <h3 style={{ marginTop: 0 }}>Быстрая поддержка</h3>
            <p className="muted">Скоро подключим онлайн-оплату. Пока можно оставить заявку в техподдержке.</p>
            <a href="/support" className="btn btn-primary">Связаться с поддержкой</a>
          </div>
          <div style={{ border: "1px solid #e7d4a1", borderRadius: 12, padding: 14, background: "#fff7dd" }}>
            <h3 style={{ marginTop: 0 }}>Партнерская помощь</h3>
            <p className="muted">Для клубов и брендов доступна партнерская модель и спонсорские пакеты.</p>
            <a href="/support" className="btn btn-gold">Стать партнером</a>
          </div>
        </div>
      </section>
    </main>
  );
}
