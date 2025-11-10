export default function SongCard({ title, artist, embedUrl, chorus, lyricsUrl }) {
  const sanitizedId = `${title} ${artist}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const isYouTube = embedUrl.includes("youtube.com") || embedUrl.includes("youtu.be");
  const isSoundCloud = embedUrl.includes("soundcloud.com");
  const displayTitle = `${title}\n\n`;

  let resolvedEmbed = embedUrl;

  if (embedUrl.includes("youtu.be")) {
    const videoId = embedUrl.split("youtu.be/")[1]?.split("?")[0];
    if (videoId) {
      resolvedEmbed = `https://www.youtube.com/embed/${videoId}`;
    }
  }

  if (isSoundCloud && !embedUrl.includes("w.soundcloud.com/player")) {
    const encoded = encodeURIComponent(embedUrl);
    resolvedEmbed = `https://w.soundcloud.com/player/?url=${encoded}&color=%23ffffff&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;
  }

  return (
    <article
      id={sanitizedId}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-black/80 p-8 shadow-[0_35px_70px_-50px_rgba(255,255,255,0.6)] transition duration-500 hover:border-white/40 hover:shadow-[0_45px_90px_-55px_rgba(255,255,255,0.55)] sm:p-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff22,transparent_65%)] opacity-40 transition duration-500 group-hover:opacity-60" />

      <header className="relative z-10 mb-8 flex min-h-[150px] flex-col gap-4">
        <div className="flex flex-1 flex-col justify-start">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
            Sing-Along Anthem
          </p>
          <div className="mt-2 grid h-[96px] content-start sm:h-[104px]">
            <h3 className="whitespace-pre-line text-[1.65rem] font-black uppercase leading-[1.25] tracking-[0.08em] text-white sm:text-[1.85rem]">
              {displayTitle}
            </h3>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/40">
            {artist}
          </p>
        </div>
        {lyricsUrl ? (
          <a
            href={lyricsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-max items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/70 transition hover:border-white hover:bg-white/10 hover:text-white"
          >
            Go to Lyrics
            <span aria-hidden="true" className="text-lg">
              ↗
            </span>
          </a>
        ) : null}
      </header>

      <div className="relative z-10 overflow-hidden rounded-lg border border-white/15 bg-black/70">
        <iframe
          src={resolvedEmbed}
          title={`${title} by ${artist}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen={isYouTube}
          className={`w-full ${isSoundCloud ? "h-[166px]" : "aspect-video"}`}
        />
      </div>

      {chorus ? (
        <pre className="relative z-10 mt-8 whitespace-pre-wrap rounded-lg border border-white/10 bg-black/60 p-6 font-mono text-xs uppercase tracking-[0.25em] text-white/70">
          {chorus}
        </pre>
      ) : null}
    </article>
  );
}

