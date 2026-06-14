"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

const eventData = {
  guest: "Keluarga Besar Bidang PAUD & PNF Dan Bidang PTK",
  title: "Selamatan Khitanan",
  childName: "Bara Agustry Nugroho",
  familyName: "Keluarga Bapak Harun",
  date: "Senin, 15 Juni 2026",
  time: "Pukul 11.00 WIB",
  place: "Rumah Kediaman Bapak Harun",
  village: "Desa Tanjung Lay",
  latitude: -0.37334135971100907,
  longitude: 111.7464290551618,
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-0.37334135971100907,111.7464290551618",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=-0.37334135971100907,111.7464290551618&z=16&output=embed",
  childPhoto: "/images/bara-khitanan-baru.jpg?v=1",
  eventDateTime: "2026-06-15T11:00:00+07:00",
};

type IconName =
  | "play"
  | "pause"
  | "calendar"
  | "clock"
  | "map"
  | "home"
  | "sparkle"
  | "user"
  | "heart"
  | "music"
  | "pray"
  | "flower"
  | "gift"
  | "mosque";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isEnded: boolean;
};

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const icons: Record<IconName, ReactNode> = {
    play: <path d="M8 5v14l11-7L8 5z" fill="currentColor" />,
    pause: (
      <>
        <path d="M7 5h4v14H7V5z" fill="currentColor" />
        <path d="M13 5h4v14h-4V5z" fill="currentColor" />
      </>
    ),
    calendar: (
      <>
        <path d="M8 2v4M16 2v4M3.5 9.5h17" />
        <path d="M6 4h12a2.5 2.5 0 0 1 2.5 2.5V18A2.5 2.5 0 0 1 18 20.5H6A2.5 2.5 0 0 1 3.5 18V6.5A2.5 2.5 0 0 1 6 4Z" />
      </>
    ),
    clock: (
      <>
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    map: (
      <>
        <path d="M12 21s7-4.8 7-11a7 7 0 1 0-14 0c0 6.2 7 11 7 11Z" />
        <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      </>
    ),
    home: (
      <>
        <path d="M4 11.5 12 4l8 7.5" />
        <path d="M6.5 10.5V20h11V10.5" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
    sparkle: (
      <>
        <path d="M12 2 14.2 8.2 20.5 10.5 14.2 12.8 12 19 9.8 12.8 3.5 10.5 9.8 8.2 12 2Z" />
        <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
      </>
    ),
    user: (
      <>
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    heart: (
      <path d="M20.8 5.6a5.1 5.1 0 0 0-7.2 0L12 7.2l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2L12 21l8.8-8.2a5.1 5.1 0 0 0 0-7.2Z" />
    ),
    music: (
      <>
        <path d="M9 18V5l11-2v13" />
        <path d="M6.5 21A2.5 2.5 0 1 0 6.5 16a2.5 2.5 0 0 0 0 5Z" />
        <path d="M17.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      </>
    ),
    pray: (
      <>
        <path d="M8 11V5.5a2 2 0 1 1 4 0V12" />
        <path d="M12 12V4.5a2 2 0 1 1 4 0V13" />
        <path d="M16 13V7.5a2 2 0 1 1 4 0V15c0 4-3 7-8 7s-8-3-8-7v-3.5a2 2 0 1 1 4 0V15" />
      </>
    ),
    flower: (
      <>
        <path d="M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
        <path d="M12 10.5C10 7.5 10.5 4 12 3c1.5 1 2 4.5 0 7.5Z" />
        <path d="M13.5 12c3-2 6.5-1.5 7.5 0-1 1.5-4.5 2-7.5 0Z" />
        <path d="M12 13.5c2 3 1.5 6.5 0 7.5-1.5-1-2-4.5 0-7.5Z" />
        <path d="M10.5 12c-3 2-6.5 1.5-7.5 0 1-1.5 4.5-2 7.5 0Z" />
      </>
    ),
    gift: (
      <>
        <path d="M20 12v8H4v-8" />
        <path d="M2.5 7h19v5h-19z" />
        <path d="M12 7v13" />
        <path d="M12 7H8.5A2.5 2.5 0 1 1 11 4.5L12 7Z" />
        <path d="M12 7h3.5A2.5 2.5 0 1 0 13 4.5L12 7Z" />
      </>
    ),
    mosque: (
      <>
        <path d="M4 20h16" />
        <path d="M6 20V10.5a6 6 0 0 1 12 0V20" />
        <path d="M12 4V2.5" />
        <path d="M9 20v-5a3 3 0 0 1 6 0v5" />
        <path d="M3.5 20v-6M20.5 20v-6" />
      </>
    ),
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function getTimeLeft(): TimeLeft {
  const targetDate = new Date(eventData.eventDateTime).getTime();
  const now = new Date().getTime();
  const difference = targetDate - now;

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isEnded: true,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isEnded: false,
  };
}

function formatNumber(value: number) {
  return value.toString().padStart(2, "0");
}

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isOpened, setIsOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const openInvitation = async () => {
    if (isOpening) return;

    setIsOpening(true);

    try {
      if (audioRef.current) {
        audioRef.current.volume = 0.55;
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
    }

    window.setTimeout(() => {
      setIsOpened(true);
    }, 900);
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      await audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <main className="min-h-dvh overflow-hidden bg-[#130905] text-[#fff8e8]">
      <audio ref={audioRef} src="/audio/lagu-jawa.mp3" loop preload="auto" />

      {!isOpened ? (
        <CoverSection onOpen={openInvitation} isOpening={isOpening} />
      ) : (
        <div className="animate-[fadeInPage_900ms_ease-out_forwards]">
          <MusicButton isPlaying={isPlaying} onClick={toggleMusic} />
          <FloatingNav />
          <HeroSection />
          <CountdownSection />
          <InviteSection />
          <ChildSection />
          <EventSection />
          <LocationSection />
          <PrayerSection />
          <ClosingSection />
        </div>
      )}
    </main>
  );
}

function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out ${
        isVisible
          ? "translate-y-0 opacity-100 blur-0"
          : "translate-y-8 opacity-0 blur-sm"
      }`}
    >
      {children}
    </div>
  );
}

function SectionBadge({
  icon,
  children,
}: {
  icon: IconName;
  children: ReactNode;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-200/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.28em] text-amber-200 shadow-lg shadow-black/10 backdrop-blur sm:text-xs">
      <Icon name={icon} className="h-4 w-4" />
      {children}
    </div>
  );
}

function CoverSection({
  onOpen,
  isOpening,
}: {
  onOpen: () => void;
  isOpening: boolean;
}) {
  return (
    <section
      className={`relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-8 transition-all duration-700 ease-in-out sm:px-6 ${
        isOpening ? "scale-[1.04] opacity-0 blur-sm" : "scale-100 opacity-100"
      }`}
    >
      <div className="batik-pattern absolute inset-0 opacity-25" />

      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#130905] via-[#241109] to-[#2d170c] transition-transform duration-700 ease-in-out ${
          isOpening ? "-translate-x-full" : "translate-x-0"
        }`}
      />

      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#130905] via-[#241109] to-[#2d170c] transition-transform duration-700 ease-in-out ${
          isOpening ? "translate-x-full" : "translate-x-0"
        }`}
      />

      <div className="absolute left-[-120px] top-[-120px] h-72 w-72 rounded-full bg-amber-400/20 blur-3xl sm:h-96 sm:w-96" />
      <div className="absolute bottom-[-140px] right-[-120px] h-80 w-80 rounded-full bg-orange-700/25 blur-3xl sm:h-[28rem] sm:w-[28rem]" />

      <div
        className={`relative z-10 w-full max-w-md overflow-hidden rounded-[2rem] border border-amber-300/25 bg-[#241109]/90 p-5 text-center shadow-2xl shadow-black/50 backdrop-blur transition-all duration-700 ease-in-out sm:p-8 ${
          isOpening ? "-translate-y-8 scale-95 opacity-0" : "translate-y-0 scale-100 opacity-100"
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-300 to-transparent" />

        <SectionBadge icon="sparkle">Undangan</SectionBadge>

        <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full border border-amber-300/40 bg-gradient-to-br from-amber-200 via-yellow-500 to-orange-700 text-4xl shadow-xl shadow-orange-950/30 sm:h-24 sm:w-24 sm:text-5xl">
          ꦱ
        </div>

        <h1 className="mt-6 font-playfair text-4xl font-bold leading-tight text-amber-100 sm:text-5xl">
          {eventData.title}
        </h1>

        <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-amber-50/80 sm:text-base">
          Kepada Yth.
          <br />
          <span className="font-semibold text-white">{eventData.guest}</span>
        </p>

        <div className="gold-line my-6 h-px" />

        <p className="text-sm leading-7 text-amber-50/75 sm:text-base">
          Dengan penuh rasa syukur dan hormat, kami mengundang Bapak/Ibu untuk
          menghadiri acara selamatan khitanan keluarga kami.
        </p>

        <button
          onClick={onOpen}
          disabled={isOpening}
          className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-300 via-yellow-500 to-orange-600 px-5 py-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#261208] shadow-xl shadow-orange-950/40 transition hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-80 sm:text-sm"
        >
          <Icon
            name={isOpening ? "sparkle" : "play"}
            className="h-4 w-4"
          />
          {isOpening ? "Membuka..." : "Buka Undangan"}
        </button>

        <p className="mt-4 text-xs leading-6 text-amber-100/55">
          Musik Jawa akan diputar setelah undangan dibuka.
        </p>
      </div>
    </section>
  );
}

function MusicButton({
  isPlaying,
  onClick,
}: {
  isPlaying: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="fixed right-3 top-3 z-50 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-[#241109]/90 px-4 py-3 text-xs font-semibold text-amber-100 shadow-xl shadow-black/30 backdrop-blur transition hover:bg-[#3a1d0f] active:scale-95 sm:right-5 sm:top-5 sm:text-sm"
      aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
    >
      <Icon name={isPlaying ? "pause" : "music"} className="h-4 w-4" />
      Musik
    </button>
  );
}

function FloatingNav() {
  const navItems = [
    {
      label: "Beranda",
      href: "#beranda",
      icon: "home" as IconName,
    },
    {
      label: "Undangan",
      href: "#undangan",
      icon: "heart" as IconName,
    },
    {
      label: "Ananda",
      href: "#ananda",
      icon: "user" as IconName,
    },
    {
      label: "Acara",
      href: "#acara",
      icon: "calendar" as IconName,
    },
    {
      label: "Lokasi",
      href: "#lokasi",
      icon: "map" as IconName,
    },
    {
      label: "Doa",
      href: "#doa",
      icon: "sparkle" as IconName,
    },
  ];

  return (
    <nav className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 rounded-[1.5rem] border border-amber-300/25 bg-[#241109]/90 px-3 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:bottom-5 sm:max-w-xl">
      <div className="grid grid-cols-6 gap-1">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[10px] font-semibold text-amber-100/65 transition hover:bg-amber-200/10 hover:text-amber-100 active:scale-95 sm:text-xs"
          >
            <Icon
              name={item.icon}
              className="h-4 w-4 text-amber-300/80 transition group-hover:text-amber-200 sm:h-5 sm:w-5"
            />
            <span className="hidden sm:block">{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-dvh items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8"
    >
      <div className="batik-pattern absolute inset-0 opacity-20" />
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-400/20 blur-3xl sm:h-[30rem] sm:w-[30rem]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#130905] to-transparent" />

      <ScrollReveal className="relative z-10 mx-auto w-full max-w-5xl">
        <SectionBadge icon="flower">Sugeng Rawuh</SectionBadge>

        <div className="mx-auto mt-7 flex h-24 w-24 items-center justify-center rounded-full border border-amber-300/40 bg-[#241109]/85 text-5xl shadow-2xl shadow-black/40 sm:h-32 sm:w-32 sm:text-7xl">
          ꦒ
        </div>

        <h2 className="mx-auto mt-7 max-w-4xl font-playfair text-4xl font-bold leading-tight text-amber-100 sm:text-6xl lg:text-7xl">
          Undangan Selamatan Khitanan
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-amber-50/80 sm:text-base sm:leading-8 lg:text-lg">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud
          menyelenggarakan acara selamatan khitanan putra/adik kami.
        </p>

        <div className="mx-auto mt-8 grid max-w-3xl gap-4 rounded-[1.75rem] border border-amber-300/20 bg-[#241109]/80 p-5 shadow-2xl shadow-black/30 backdrop-blur sm:p-7 md:grid-cols-3">
          <InfoMini icon="calendar" label="Tanggal" value={eventData.date} />
          <InfoMini icon="clock" label="Waktu" value={eventData.time} />
          <InfoMini icon="map" label="Lokasi" value={eventData.village} />
        </div>
      </ScrollReveal>
    </section>
  );
}

function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative px-4 pb-10 pt-0 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-8 h-40 bg-amber-500/10 blur-3xl" />

      <ScrollReveal className="relative mx-auto max-w-5xl -translate-y-8 overflow-hidden rounded-[2rem] border border-amber-300/20 bg-[#241109]/90 p-5 text-center shadow-2xl shadow-black/35 backdrop-blur sm:p-8">
        <div className="batik-pattern absolute inset-0 opacity-10" />

        <div className="relative">
          <SectionBadge icon="clock">Menuju Acara</SectionBadge>

          <h2 className="mt-5 font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
            Hitung Mundur Hari Bahagia
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-amber-50/70 sm:text-base">
            Acara akan dilaksanakan pada {eventData.date}, {eventData.time}.
          </p>

          {timeLeft.isEnded ? (
            <div className="mt-8 rounded-[1.5rem] border border-amber-300/20 bg-amber-200/10 p-6">
              <p className="font-playfair text-2xl font-bold text-amber-100 sm:text-3xl">
                Acara sedang berlangsung atau telah selesai.
              </p>
              <p className="mt-3 text-sm leading-7 text-amber-50/65">
                Terima kasih atas doa dan kehadiran Bapak/Ibu/Saudara/i.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
              <CountdownCard label="Hari" value={timeLeft.days.toString()} />
              <CountdownCard label="Jam" value={formatNumber(timeLeft.hours)} />
              <CountdownCard
                label="Menit"
                value={formatNumber(timeLeft.minutes)}
              />
              <CountdownCard
                label="Detik"
                value={formatNumber(timeLeft.seconds)}
              />
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}

function CountdownCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-amber-300/20 bg-[#130905]/75 p-4 shadow-xl shadow-black/20 sm:p-5">
      <p className="font-playfair text-4xl font-bold leading-none text-amber-100 sm:text-5xl lg:text-6xl">
        {value}
      </p>
      <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300/80 sm:text-xs">
        {label}
      </p>
    </div>
  );
}

function InfoMini({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-amber-300/15 bg-amber-100/5 p-4">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-amber-300/10 text-amber-200">
        <Icon name={icon} className="h-5 w-5" />
      </div>

      <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.25em] text-amber-300/80">
        {label}
      </p>

      <p className="mt-2 text-sm font-semibold leading-6 text-white">{value}</p>
    </div>
  );
}

function InviteSection() {
  return (
    <section
      id="undangan"
      className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <ScrollReveal className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-amber-300/20 bg-gradient-to-br from-[#2d170c] via-[#211008] to-[#130905] p-5 shadow-2xl shadow-black/35 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.2fr] lg:items-center">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-amber-300/20 bg-[#130905]/75 p-6 text-center shadow-inner sm:p-8">
            <div className="batik-pattern absolute inset-0 opacity-15" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
            <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-amber-300/10 blur-2xl" />
            <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-orange-700/20 blur-2xl" />

            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/25 bg-amber-200/10 text-amber-200 shadow-xl shadow-black/20">
                <Icon name="mosque" className="h-8 w-8" />
              </div>

              <p className="mt-6 font-cinzel text-5xl leading-none text-amber-200 sm:text-7xl">
                ꦥꦩ꧀ꦧꦒꦾ
              </p>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.32em] text-amber-300/90 sm:text-sm">
                Pambagya
              </p>

              <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-amber-50/70">
                Dengan rasa syukur, kami bermaksud menyampaikan undangan serta
                mengharap kehadiran Bapak/Ibu untuk memberikan doa restu.
              </p>

              <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />

              <p className="mt-5 font-playfair text-xl font-semibold text-white">
                {eventData.title}
              </p>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <SectionBadge icon="heart">Dengan Hormat</SectionBadge>

            <h2 className="mt-5 font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
              Mengundang Bapak/Ibu/Saudara/i
            </h2>

            <p className="mt-5 text-sm leading-8 text-amber-50/75 sm:text-base">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
              Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
              dalam acara selamatan khitanan keluarga kami.
            </p>

            <div className="mt-6 rounded-[1.25rem] border border-amber-300/20 bg-amber-200/10 p-5">
              <p className="text-sm leading-7 text-amber-50/80 sm:text-base">
                Undangan ini kami tujukan kepada:
              </p>

              <p className="mt-2 font-semibold leading-7 text-amber-100 sm:text-lg">
                {eventData.guest}
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function ChildSection() {
  return (
    <section
      id="ananda"
      className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="absolute left-[-180px] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      <ScrollReveal className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <SectionBadge icon="user">Ananda</SectionBadge>

            <h2 className="mt-5 font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {eventData.childName}
            </h2>

            <p className="mt-5 text-sm leading-8 text-amber-50/75 sm:text-base">
              Semoga menjadi anak yang sholeh, sehat, berbakti kepada orang
              tua, serta senantiasa berada dalam lindungan Allah SWT.
            </p>

            <div className="gold-line my-7 h-px" />

            <div className="grid gap-4 sm:grid-cols-2 lg:max-w-lg">
              <SmallCard
                icon="sparkle"
                title="Doa Baik"
                text="Semoga tumbuh sehat, bahagia, dan menjadi kebanggaan keluarga."
              />
              <SmallCard
                icon="heart"
                title="Penuh Syukur"
                text="Menjadi momen bahagia yang penuh doa dan keberkahan."
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-[330px] sm:max-w-[420px]">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-amber-300/25 via-orange-600/10 to-transparent blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-amber-300/30 bg-gradient-to-br from-[#3a1c0d] via-[#1f0d06] to-[#130905] p-3 shadow-2xl shadow-black/50">
                <div className="absolute inset-0 batik-pattern opacity-10" />

                <div className="relative overflow-hidden rounded-[1.5rem] border border-amber-200/15 bg-[radial-gradient(circle_at_top,#6b3414_0%,#2a1208_42%,#130905_100%)]">
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#130905] via-[#130905]/70 to-transparent" />
                  <div className="absolute left-1/2 top-8 h-44 w-44 -translate-x-1/2 rounded-full bg-amber-300/15 blur-3xl" />

                  <div className="relative mx-auto flex aspect-[4/5] items-end justify-center">
                    <Image
                      src={eventData.childPhoto}
                      alt="Foto Bara Agustry Nugroho"
                      fill
                      unoptimized
                      className="object-contain object-bottom drop-shadow-[0_24px_35px_rgba(0,0,0,0.55)]"
                      sizes="(max-width: 640px) 88vw, (max-width: 1024px) 420px, 460px"
                      priority
                    />
                  </div>
                </div>

                <div className="relative mt-3 rounded-2xl border border-amber-300/20 bg-[#130905]/70 px-4 py-3 text-center backdrop-blur">
                  <p className="font-playfair text-xl font-bold text-white sm:text-2xl">
                    {eventData.childName}
                  </p>

                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300/80">
                    Selamatan Khitanan
                  </p>
                </div>
              </div>

              <div className="absolute -right-3 -top-3 hidden h-16 w-16 items-center justify-center rounded-full border border-amber-300/25 bg-[#241109] text-2xl shadow-xl sm:flex">
                ꦧ
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function SmallCard({
  icon,
  title,
  text,
}: {
  icon: IconName;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-amber-300/15 bg-amber-100/5 p-4 text-left">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/10 text-amber-200">
          <Icon name={icon} className="h-5 w-5" />
        </div>

        <div>
          <p className="font-semibold text-white">{title}</p>
          <p className="mt-1 text-xs leading-5 text-amber-50/60">{text}</p>
        </div>
      </div>
    </div>
  );
}

function EventSection() {
  const details = [
    {
      icon: "calendar" as IconName,
      title: "Hari & Tanggal",
      value: eventData.date,
    },
    {
      icon: "clock" as IconName,
      title: "Waktu",
      value: eventData.time,
    },
    {
      icon: "home" as IconName,
      title: "Tempat",
      value: `${eventData.place}, ${eventData.village}`,
    },
  ];

  return (
    <section
      id="acara"
      className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="absolute inset-x-0 top-1/2 h-72 -translate-y-1/2 bg-amber-500/10 blur-3xl" />

      <ScrollReveal className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <SectionBadge icon="calendar">Waktu Acara</SectionBadge>

          <h2 className="mt-5 font-playfair text-3xl font-bold text-white sm:text-5xl">
            Catat Tanggalnya
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((item) => (
            <div
              key={item.title}
              className="group rounded-[1.5rem] border border-amber-300/20 bg-[#241109]/85 p-6 text-center shadow-xl shadow-black/20 backdrop-blur transition hover:-translate-y-1 hover:border-amber-300/40"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-200/10 text-amber-200 shadow-lg shadow-black/10">
                <Icon name={item.icon} className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                {item.title}
              </h3>

              <p className="mt-4 text-base font-semibold leading-7 text-white sm:text-lg">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="lokasi" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-amber-300/20 bg-[#241109]/85 p-5 text-center shadow-2xl shadow-black/35 sm:p-8 lg:p-10">
        <div className="batik-pattern absolute inset-0 opacity-10" />

        <div className="relative">
          <SectionBadge icon="map">Lokasi Acara</SectionBadge>

          <h2 className="mt-5 font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
            {eventData.place}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-amber-50/75 sm:text-base">
            Acara akan dilaksanakan di {eventData.village}. Semoga kehadiran
            Bapak/Ibu/Saudara/i menjadi doa dan kebahagiaan bagi keluarga kami.
          </p>

          <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-amber-300/25 bg-[#130905] p-2 shadow-2xl shadow-black/30">
            <div className="relative h-[280px] overflow-hidden rounded-[1.2rem] bg-[#170c07] sm:h-[360px] lg:h-[420px]">
              <iframe
                title="Peta lokasi acara selamatan khitanan"
                src={eventData.mapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-2xl rounded-[1.5rem] border border-amber-300/20 bg-[#130905]/85 p-5 shadow-inner sm:p-7">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/25 bg-amber-200/10 text-amber-200">
              <Icon name="map" className="h-8 w-8" />
            </div>

            <p className="mt-4 text-lg font-semibold text-amber-100 sm:text-xl">
              {eventData.place}
            </p>

            <p className="mt-2 text-sm leading-7 text-amber-50/65">
              {eventData.village}
            </p>

            <p className="mt-3 text-xs leading-6 text-amber-50/45">
              Titik koordinat: {eventData.latitude}, {eventData.longitude}
            </p>
          </div>

          <a
            href={eventData.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-300 via-yellow-500 to-orange-600 px-6 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#261208] shadow-xl shadow-orange-950/40 transition hover:scale-[1.02] active:scale-[0.98] sm:w-auto sm:px-8 sm:text-sm"
          >
            <Icon name="map" className="h-4 w-4" />
            Arahkan ke Lokasi
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}

function PrayerSection() {
  return (
    <section id="doa" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal className="mx-auto max-w-4xl rounded-[2rem] border border-amber-300/20 bg-gradient-to-br from-amber-200/10 via-[#241109] to-orange-700/10 p-6 text-center shadow-2xl shadow-black/20 sm:p-10">
        <SectionBadge icon="heart">Doa & Harapan</SectionBadge>

        <h2 className="mt-5 font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
          Semoga Membawa Keberkahan
        </h2>

        <p className="mt-6 text-sm leading-8 text-amber-50/75 sm:text-base">
          Ya Allah, jadikanlah anak kami anak yang sholeh, sehat, berbakti
          kepada orang tua, bermanfaat bagi agama, keluarga, dan masyarakat,
          serta senantiasa berada dalam lindungan-Mu.
        </p>
      </ScrollReveal>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="relative px-4 pb-32 pt-20 text-center sm:px-6 sm:pb-36 sm:pt-24 lg:px-8">
      <div className="batik-pattern absolute inset-0 opacity-20" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/30 to-transparent" />

      <ScrollReveal className="relative mx-auto max-w-3xl">
        <p className="font-cinzel text-4xl leading-tight text-amber-200 sm:text-6xl">
          ꦩꦠꦸꦂꦱꦸꦮꦸꦤ꧀
        </p>

        <h2 className="mt-6 font-playfair text-4xl font-bold text-white sm:text-5xl">
          Matur Nuwun
        </h2>

        <p className="mt-6 text-sm leading-8 text-amber-50/75 sm:text-base">
          Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami sekeluarga
          mengucapkan terima kasih. Semoga Allah SWT membalas segala kebaikan
          dan melimpahkan keberkahan untuk kita semua.
        </p>

        <div className="gold-line my-9 h-px" />

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300 sm:text-sm">
          Hormat Kami
        </p>

        <p className="mt-3 font-playfair text-2xl font-bold text-white sm:text-3xl">
          {eventData.familyName}
        </p>
      </ScrollReveal>
    </section>
  );
}