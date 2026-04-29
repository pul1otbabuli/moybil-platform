type StreamPlayerProps = {
  title: string;
  url: string;
};

function normalizeYouTube(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function normalizeVk(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("vkvideo.ru")) {
      return url;
    }
    if (parsed.hostname.includes("vk.com") && parsed.pathname.includes("video")) {
      return `${parsed.origin}${parsed.pathname}`;
    }
  } catch {
    return null;
  }
  return null;
}

function resolveEmbedUrl(rawUrl: string): string | null {
  const yt = normalizeYouTube(rawUrl);
  if (yt) return yt;

  const vk = normalizeVk(rawUrl);
  if (vk) return vk;

  return null;
}

export function StreamPlayer({ title, url }: StreamPlayerProps) {
  const embedUrl = resolveEmbedUrl(url);

  if (!embedUrl) {
    return (
      <article style={{ borderRadius: 12, border: "1px solid #c5d7ca", background: "#f6fbf7", padding: 12 }}>
        <p style={{ margin: 0, fontWeight: 700 }}>{title}</p>
        <p className="muted" style={{ marginBottom: 0 }}>Неподдерживаемая ссылка трансляции.</p>
      </article>
    );
  }

  return (
    <article style={{ borderRadius: 12, border: "1px solid #c5d7ca", background: "#fff", padding: 12 }}>
      <p style={{ margin: "0 0 10px", fontWeight: 700 }}>{title}</p>
      <div style={{ position: "relative", width: "100%", paddingTop: "56.25%", overflow: "hidden", borderRadius: 10, background: "#f1f5f9" }}>
        <iframe
          src={embedUrl}
          title={title}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </article>
  );
}
