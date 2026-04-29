const gallery = [
  { id: "ph1", title: "Финал Moybil Open", type: "Фото", source: "Архив турнира" },
  { id: "ph2", title: "Победители сезона", type: "Фото", source: "Пресс-служба" },
  { id: "vd1", title: "Лучшие удары недели", type: "Видео", source: "YouTube" },
  { id: "vd2", title: "Закулисье турнира", type: "Видео", source: "VK Video" },
];

export default function MediaPage() {
  return (
    <main className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <section className="section" style={{ marginBottom: 16 }}>
        <p className="subtitle">Media</p>
        <h1 className="title">Фото и видео</h1>
        <p className="muted">Галерея материалов турниров: ключевые кадры, интервью, хайлайты и архив трансляций.</p>
      </section>

      <section className="grid grid-2">
        {gallery.map((item) => (
          <article key={item.id} className="section" style={{ position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(140deg, rgba(47,125,50,.1), rgba(191,152,52,.1))" }} />
            <div style={{ position: "relative" }}>
              <p className="pill">{item.type}</p>
              <h3 style={{ marginBottom: 8 }}>{item.title}</h3>
              <p className="muted" style={{ margin: 0 }}>Источник: {item.source}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
