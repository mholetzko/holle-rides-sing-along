import Head from "next/head";
import Image from "next/image";
import SongCard from "../components/SongCard.jsx";

const songs = [
  {
    title: "Lemon Tree (Citrus Hill Remix)",
    artist: "Fool's Garden",
    embedUrl: "https://www.youtube.com/embed/vSxlM-Bmofs",
    chorus: ``,
    lyricsUrl: "https://genius.com/Fools-garden-lemon-tree-lyrics",
  },
  {
    title: "Mr. Brightside",
    artist: "The Killers",
    embedUrl: "https://www.youtube.com/embed/MgLNRY49TsY",
    chorus: ``,
    lyricsUrl: "https://genius.com/The-killers-mr-brightside-lyrics",
  },
  {
    title: "Bye Bye Bye",
    artist: "*NSYNC",
    embedUrl: "https://www.youtube.com/embed/Eo-KmOd3i7s",
    chorus: ``,
    lyricsUrl: "https://genius.com/Nsync-bye-bye-bye-lyrics",
  },
  {
    title: "Wackelkontakt",
    artist: "oimara",
    embedUrl: "https://www.youtube.com/embed/1SXQfd8f-o0",
    chorus: ``,
    lyricsUrl: "https://genius.com/Oimara-wackelkontakt-lyrics",
  },
  {
    title: "Tearin' Up My Heart",
    artist: "*NSYNC",
    embedUrl: "https://www.youtube.com/embed/RTzXTQ-Ngik",
    chorus: ``,
    lyricsUrl: "https://genius.com/Nsync-tearin-up-my-heart-lyrics",
  },
  {
    title: "Since U Been Gone",
    artist: "Kelly Clarkson",
    embedUrl: "https://www.youtube.com/embed/pQ2h0pw4F1Q",
    chorus: ``,
    lyricsUrl: "https://genius.com/Kelly-clarkson-since-u-been-gone-lyrics",
  },
  {
    title: "Wonderwall",
    artist: "Oasis",
    embedUrl: "https://www.youtube.com/embed/bx1Bh8ZvH84",
    chorus: ``,
    lyricsUrl: "https://genius.com/Oasis-wonderwall-lyrics",
  },
  {
    title: "Don't Blame Me",
    artist: "Taylor Swift",
    embedUrl: "https://www.youtube.com/embed/kRJKB291Z1g",
    chorus: ``,
    lyricsUrl: "https://genius.com/Taylor-swift-dont-blame-me-lyrics",
  },
  {
    title: "Incomplete",
    artist: "Backstreet Boys",
    embedUrl: "https://www.youtube.com/embed/WVe80iZtlYU",
    chorus: ``,
    lyricsUrl: "https://genius.com/Backstreet-boys-incomplete-lyrics",
  },
  {
    title: "Angels",
    artist: "Robbie Williams",
    embedUrl: "https://www.youtube.com/embed/luwAMFcc2f8",
    chorus: ``,
    lyricsUrl: "https://genius.com/Robbie-williams-angels-lyrics",
  },
  {
    title: "Don't Stop Believin'",
    artist: "Journey",
    embedUrl: "https://www.youtube.com/embed/1k8craCGpgs",
    chorus: ``,
    lyricsUrl: "https://genius.com/Journey-dont-stop-believin-lyrics",
  },
  {
    title: "Viva La Vida",
    artist: "Coldplay",
    embedUrl: "https://soundcloud.com/blackpxnda/coldplay-viva-la-vida-skycrow-90s-electro-remix?si=59f4d202ebe849f583e93a497a2c252b&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
    chorus: ``,
    lyricsUrl: "https://genius.com/Coldplay-viva-la-vida-lyrics",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Sing-Along Ride #1</title>
        <meta
          name="description"
          content="Sing-Along Ride #1 — curated cycling class playlist with embedded tracks and lyric links."
        />
        <link rel="icon" href="/holle-rides.svg" />
      </Head>
      <div className="relative min-h-screen overflow-hidden bg-[#030303] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(circle_at_top,#ffffff29,transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-10 hidden w-px bg-gradient-to-b from-transparent via-white/20 to-transparent md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-10 hidden w-px bg-gradient-to-b from-transparent via-white/25 to-transparent md:block"
        />

        <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-16 sm:px-12 lg:px-20">
          <header className="flex flex-col gap-12 pt-6 sm:pt-10">
            <div className="flex items-center gap-5">
              <span className="flex h-14 w-14 items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2">
                <Image
                  src="/holle-rides.svg"
                  alt="Holle-Rides logo"
                  width={56}
                  height={56}
                  priority
                />
              </span>
              <span className="text-base font-semibold uppercase tracking-[0.55em] text-white/70">
                Holle-Rides
              </span>
            </div>
            <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
              <p className="inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.45em] text-white/60">
                Ride · Sing · Repeat
              </p>
              <h1 className="mt-6 text-4xl font-black uppercase tracking-[0.12em] text-white sm:text-5xl lg:text-6xl">
                  Sing-Along Ride #1
                </h1>
            </div>
              <div className="relative flex flex-col items-start gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.5em] text-white/40">
                  Tonight&apos;s Lineup
                </span>
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.38em] text-white/40">
                  <span className="h-px w-12 bg-white/15" />
                  11 tracks · 45 min of sweat
                </div>
              </div>
            </div>
          </header>

          <main className="grid grid-cols-1 gap-10 pb-20 sm:grid-cols-2 xl:grid-cols-3">
            {songs.map((song) => (
              <SongCard key={song.title} {...song} />
            ))}
          </main>
        </div>
      </div>
    </>
  );
}

