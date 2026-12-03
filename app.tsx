import React, { useEffect, useRef, useState } from "react";
import { Boxes, Gamepad2, MessagesSquare, ShieldCheck, Mic, CalendarCheck, Bot, UserCheck, ArrowRight, ArrowUpRight, Check, ChevronRight, Crown, Sparkles, Users, Volume2, HeartHandshake, Megaphone, FolderInput, OctagonAlert, Headphones, Menu, X, Copy } from "lucide-react";

const DISCORD = "https://discord.gg/BADT3T9zk";

const roles = [
  { group: "PIMPINAN SERVER", items: [
    { icon: "👑", name: "CEO", color: "#111111", ring: "#6e6e6e", desc: "Pemilik server. Penentu arah, visi, dan keputusan akhir Nexus Community." },
    { icon: "🌐", name: "Director", color: "#4A0000", ring: "#ff5f5f", desc: "Tangan kanan CEO. Mengawasi strategi dan jalannya seluruh tim." },
    { icon: "⚙️", name: "Manager", color: "#3B2A00", ring: "#ffb84d", desc: "Operasional harian. Memastikan event, kanal, dan kegiatan jalan rapi." },
    { icon: "🛡️", name: "Head Moderator", color: "#0B2C4A", ring: "#5fb2ff", desc: "Ketua moderator. Koordinasi penegakan aturan dan penanganan laporan." },
    { icon: "🔨", name: "Moderator", color: "#1A3A5A", ring: "#65c2ff", desc: "Jaga chat tetap kondusif, menangani pelanggaran, dan bantu member." },
    { icon: "💻", name: "Support Team", color: "#0A2E1A", ring: "#00d09a", desc: "Bantu member & sistem. Jawab pertanyaan, urus teknis, dan dukung server." },
  ]},
  { group: "SPECIAL", items: [
    { icon: "🤖", name: "Bot Fleet", color: "#64748b", ring: "#cbd5e1", desc: "Bot server. Musik, mini-game, perintah, dan otomatisasi komunitas." },
    { icon: "🎬", name: "Content Creator", color: "#f472b6", ring: "#ff9ecf", desc: "Creator resmi. Bikin konten, highlight mabar, dan cerita server." },
    { icon: "👤", name: "Friends", color: "#8b5cf6", ring: "#c4b5fd", desc: "Circle dekat. Teman lama dan orang kepercayaan komunitas." },
  ]},
  { group: "MEMBER", items: [
    { icon: "⭐", name: "Contributor", color: "#00d09a", ring: "#7cffd4", desc: "Member berjasa. Aktif bantu, berkontribusi, dan bikin server hidup." },
    { icon: "🦋", name: "Social Butterfly", color: "#2dd4bf", ring: "#99f6e4", desc: "Member paling aktif. Sering nongol, ngobrol, dan nyapa duluan." },
    { icon: "✅", name: "Verified Member", color: "#cbd5e1", ring: "#f8fafc", desc: "Member resmi terverifikasi. Akses penuh ke kanal komunitas." },
  ]},
];

const rules = [
  { icon: HeartHandshake, title: "Saling Menghormati (Respect)", text: "Dilarang bullying, rasisme, menghina SARA, atau menyerang privasi. Jaga bahasa tetap santun." },
  { icon: Megaphone, title: "Anti-Spam & Promosi Ilegal", text: "Dilarang spam teks, emoji berlebihan, capslock penuh, atau promosi server lain / jualan tanpa izin Admin." },
  { icon: FolderInput, title: "Gunakan Kanal Sesuai Fungsinya", text: "Ngobrol umum di channel yang benar, bahas game di kanal yang disediakan, perintah bot hanya di #bot-command." },
  { icon: OctagonAlert, title: "Konten NSFW / 18+ Dilarang Keras", text: "Gambar, video, teks, atau link pornografi, kekerasan ekstrem, atau dewasa = Ban Permanen." },
  { icon: Headphones, title: "Kenyamanan Voice Channel (VC)", text: "Dilarang soundboard berisik terus-menerus, mic spam, teriak-teriak, atau suara bising yang mengganggu." },
  { icon: ShieldCheck, title: "Patuhi Keputusan Staf", text: "Keputusan Moderator dan Admin bersifat mutlak. Laporkan masalah ke staf, jangan drama publik." },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); } }), { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Cube({ size = 40 }: { size?: number }) {
  return <div className="relative grid place-items-center rounded-[13px] jade-btn shrink-0" style={{ width: size, height: size }}><Boxes size={size * 0.58} strokeWidth={2.4} /><span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#00ffc8] shadow-[0_0_12px_#00ffc8]" /></div>;
}

export default function App() {
  const [intro, setIntro] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setIntro(false), 1800);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => { document.body.style.overflow = intro ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [intro]);

  const copyLink = () => {
    const ta = document.createElement("textarea"); ta.value = DISCORD; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); setCopied(true); window.setTimeout(() => setCopied(false), 2200);
  };
  const go = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  const shellStyle = { boxSizing: "border-box" as const, paddingTop: "var(--safe-area-inset-top)" };

  return (
    <div data-safe-area-inset-root style={shellStyle} className="min-h-screen w-full overflow-x-clip bg-[#030806] text-[#eafff8]">
      {/* INTRO */}
      {intro && (
        <div className="fixed inset-0 z-[80] overflow-y-auto bg-[#030806] pt-[max(1rem,var(--safe-area-inset-top))] pb-8" role="dialog" aria-label="Intro Nexus Community">
          <div className="min-h-full flex flex-col items-center justify-center px-5 text-center">
            <button onClick={() => setIntro(false)} className="absolute right-4 top-[max(1rem,var(--safe-area-inset-top))] rounded-full border border-white/15 px-3 py-2 text-xs font-bold text-white/70">Lewati Intro →</button>
            <div className="relative intro-pop">
              <div className="absolute inset-0 rounded-[34px] bg-[#00d09a]/25 blur-2xl" />
              <div className="relative grid h-28 w-28 place-items-center rounded-[30px] bg-gradient-to-br from-[#00d09a] via-[#00ffc8] to-[#7cffd4] text-[#03120c] shadow-[0_0_70px_rgba(0,255,200,.45)]"><Boxes size={62} strokeWidth={2.1} /></div>
              <span className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-[#7cffd4] text-base">👑</span>
            </div>
            <h1 className="mt-8 text-[clamp(2.4rem,9vw,5rem)] font-extrabold leading-[.9]">NEXUS<br /><span className="jade-text">COMMUNITY</span></h1>
            <p className="mt-4 text-sm font-semibold tracking-[.22em] text-[#9db8ad]">MABAR • VOICE • NGOBROL</p>
            <div className="mt-9 h-2 w-56 max-w-full overflow-hidden rounded-full bg-white/10"><div className="load-bar h-full rounded-full bg-gradient-to-r from-[#00d09a] to-[#00ffc8]" /></div>
            <p className="mt-3 text-xs text-[#9db8ad]">Menyiapkan server buat lo…</p>
            <button onClick={() => setIntro(false)} className="mt-7 rounded-full px-5 py-2.5 text-sm font-bold text-[#00ffc8] underline underline-offset-4">Klik untuk masuk</button>
          </div>
        </div>
      )}

      {/* BACKGROUND */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 top-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[#00d09a]/20 blur-[110px] floaty" />
        <div className="absolute right-[-7rem] top-[38rem] h-[22rem] w-[22rem] rounded-full bg-[#00ffc8]/12 blur-[110px] floaty-slow" />
        <div className="absolute bottom-[-8rem] left-[18%] h-[20rem] w-[20rem] rounded-full bg-[#00b894]/15 blur-[100px]" />
        <div className="absolute inset-0 opacity-[.18]" style={{ backgroundImage: "linear-gradient(rgba(124,255,212,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(124,255,212,.07) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
      </div>

      {/* NAV */}
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-40 border-b border-white/[.07] bg-[#030806]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button onClick={() => go("beranda")} className="flex min-w-0 items-center gap-3 text-left" aria-label="Ke Beranda">
            <Cube size={40} />
            <span className="leading-none"><span className="block text-[17px] font-extrabold tracking-tight sm:text-lg">NEXUS <span className="text-[#00ffc8]">COMMUNITY</span></span><span className="mt-1 block text-[10px] font-bold tracking-[.18em] text-[#9db8ad]">GAMING • VOICE • CHILL</span></span>
          </button>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/75 lg:flex">
            <button className="nav-link hover:text-white" onClick={() => go("beranda")}>Beranda</button>
            <button className="nav-link hover:text-white" onClick={() => go("tentang")}>Tentang Kami</button>
            <button className="nav-link hover:text-white" onClick={() => go("roles")}>Struktur Roles</button>
            <button className="nav-link hover:text-white" onClick={() => go("peraturan")}>Peraturan</button>
            <button className="nav-link hover:text-white" onClick={() => go("mabar")}>Mabar</button>
          </nav>
          <div className="flex items-center gap-2">
            <a href={DISCORD} target="_blank" rel="noopener" className="jade-btn hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-extrabold sm:flex">Join Discord <ArrowUpRight size={17} /></a>
            <button className="grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {menuOpen && <div className="border-t border-white/10 px-5 pb-5 pt-3 lg:hidden">
          <div className="grid gap-1 text-sm font-semibold">{["beranda|Beranda","tentang|Tentang Kami","roles|Struktur Roles","peraturan|Peraturan","mabar|Mabar"].map(([id,label]) => <button key={id} onClick={() => go(id)} className="flex items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-white/5">{label}<ChevronRight size={17} className="text-[#00ffc8]" /></button>)}</div>
          <a href={DISCORD} target="_blank" rel="noopener" className="jade-btn mt-3 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-extrabold">Join Discord <ArrowUpRight size={17} /></a>
        </div>}
      </header>

      <main className="relative">
        {/* HERO */}
        <section id="beranda" className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-16 lg:pb-20">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00ffc8]/35 bg-[#00d09a]/10 px-3 py-2 text-xs font-bold text-[#7cffd4] sm:text-sm"><Sparkles size={16} /> Server Gaming &amp; Nongkrong Paling Seru!</div>
              <h1 className="mt-6 text-[clamp(2.55rem,7.5vw,5.7rem)] font-extrabold">Tempat <span className="text-[#00ffc8]">Seru-Seruan,</span><br />Mabar &amp; Ngobrol<br /><span className="jade-text shimmer">Bareng!</span></h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#b8d2c8] sm:text-lg">Selamat datang di Nexus Community. Wadah buat lo yang cari temen mabar game, nongkrong santai di voice channel, dan nambah relasi positif sesama gamer.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button onClick={() => go("roles")} className="jade-btn flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-extrabold sm:w-auto">Lihat Roles Server <ArrowRight size={18} /></button>
                <button onClick={() => go("tentang")} className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-bold hover:border-[#00ffc8] hover:text-[#7cffd4] sm:w-auto">Eksplor Komunitas</button>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-12">
            <div className="grid grid-cols-3 overflow-hidden rounded-[24px] border border-white/10 bg-[#07130f]/90 shadow-2xl">
              {([{ v: "500+", l: "Member Aktif", Icon: Users }, { v: "Tiap Malam", l: "Voice Rame", Icon: Mic }, { v: "Tiap Hari", l: "Game Bareng", Icon: Gamepad2 }] as const).map(({ v, l, Icon }) => <div key={l} className="border-r border-white/10 px-2 py-5 text-center last:border-0 sm:py-7"><Icon className="mx-auto mb-2 text-[#00ffc8]" size={22} /><div className="text-[clamp(1.15rem,4vw,2rem)] font-extrabold leading-none">{v}</div><div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#9db8ad] sm:text-xs">{l}</div></div>)}
            </div>
          </Reveal>
        </section>

        {/* 3 CARDS */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[{icon:Gamepad2,title:"Mabar Setiap Hari",text:"Dari ranked santai sampai push bareng. Tinggal masuk VC, cari party, langsung gas!",tag:"PARTY READY"},{icon:MessagesSquare,title:"Ngobrol & Chill",text:"Tempat curhat, bahas game, musik, sampai obrolan random yang bikin betah.",tag:"SELALU RAME"},{icon:ShieldCheck,title:"Komunitas Bersih",text:"Moderasi aktif dan aturan jelas. Fokusnya nyaman, aman, dan tanpa drama.",tag:"AMAN & NYAMAN"}].map((c,i) => <Reveal key={c.title}><article className="glass card-hover h-full rounded-[26px] p-6 sm:p-7"><div className="flex items-start justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#00d09a] to-[#00ffc8] text-[#03120c]"><c.icon size={28} /></span><span className="rounded-full border border-[#00ffc8]/30 px-2 py-1 text-[9px] font-extrabold tracking-widest text-[#7cffd4]">{c.tag}</span></div><h3 className="mt-6 text-2xl font-extrabold">{c.title}</h3><p className="mt-2 leading-relaxed text-[#a9c4b8]">{c.text}</p><div className="mt-5 flex items-center gap-1 text-sm font-bold text-[#00ffc8]">0{i+1} <span className="h-px w-8 bg-[#00ffc8]/50" /></div></article></Reveal>)}
          </div>
        </section>

        {/* TENTANG */}
        <section id="tentang" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
            <Reveal>
              <div><span className="text-xs font-extrabold tracking-[.22em] text-[#00ffc8]">TENTANG KAMI</span><h2 className="mt-4 text-[clamp(2.1rem,5vw,3.7rem)] font-extrabold">Bukan server kaku.<br /><span className="jade-text">Ini rumah kedua lo.</span></h2><p className="mt-5 max-w-xl leading-relaxed text-[#b8d2c8]">Nexus Community itu tempat mabar + voice + ngobrol. Datang sebagai stranger, pulang bawa circle baru. Di sini lo bisa jadi diri sendiri, tanpa ribet dan tanpa jaim.</p><div className="mt-7 grid gap-3 sm:grid-cols-2">{[{icon:Mic,t:"Voice Channel 24/7",d:"Selalu ada yang nemenin"},{icon:CalendarCheck,t:"Event Mabar",d:"Rutin, seru, dan rame"},{icon:Bot,t:"Bot Seru",d:"Mini-game & hiburan"},{icon:UserCheck,t:"Moderasi Aktif",d:"Aman dari drama"}].map((f) => <div key={f.t} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.025] p-4"><f.icon className="shrink-0 text-[#00ffc8]" size={22} /><div><p className="font-extrabold">{f.t}</p><p className="mt-1 text-sm text-[#9db8ad]">{f.d}</p></div></div>)}</div></div>
            </Reveal>
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] border border-[#00ffc8]/25 bg-gradient-to-br from-[#00d09a] via-[#00b894] to-[#07130f] p-[1px]"><div className="rounded-[27px] bg-[#07130f] p-6 sm:p-8"><div className="flex items-center justify-between"><span className="rounded-full bg-[#00d09a]/15 px-3 py-1.5 text-xs font-extrabold text-[#7cffd4]">● LIVE • VC MALAM INI</span><Volume2 className="text-[#00ffc8]" /></div><h3 className="mt-6 text-3xl font-extrabold">Nongkrong dulu,<br />mabar kemudian.</h3><p className="mt-3 text-[#a9c4b8]">Nggak harus jago. Yang penting asik, respect, dan mau ketawa bareng.</p><div className="mt-6 space-y-3">{["Masuk VC, sapa duluan","Cari party sesuai game lo","Gas mabar, bikin kenangan"].map((x,i) => <div key={x} className="flex items-center gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#00d09a] font-extrabold text-[#03120c]">{i+1}</span><span className="font-semibold">{x}</span></div>)}</div><a href={DISCORD} target="_blank" rel="noopener" className="jade-btn mt-7 flex items-center justify-center gap-2 rounded-full py-3.5 font-extrabold">Gabung Sekarang <ArrowUpRight size={18} /></a></div></div>
            </Reveal>
          </div>
        </section>

        {/* ROLES */}
        <section id="roles" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <Reveal className="max-w-3xl"><span className="text-xs font-extrabold tracking-[.22em] text-[#00ffc8]">STRUKTUR ROLES</span><h2 className="mt-3 text-[clamp(2.1rem,5vw,3.6rem)] font-extrabold">Siapa aja di balik <span className="jade-text">Nexus?</span></h2><p className="mt-3 leading-relaxed text-[#a9c4b8]">Hierarki server yang jelas, dari pimpinan sampai member. Setiap role punya peran dan tanggung jawabnya masing-masing.</p></Reveal>
          <div className="mt-9 grid gap-5 lg:grid-cols-[.85fr_1.15fr]">
            <Reveal><div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#07130f]"><div className="flex items-center gap-2 border-b border-white/10 px-5 py-4"><span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" /><span className="ml-2 text-xs font-bold text-[#9db8ad]">NEXUS COMMUNITY — ROLES</span></div><div className="p-3">{roles.map((g) => <div key={g.group}><div className="mt-2 flex items-center gap-3 px-3 py-3"><span className="h-px flex-1 bg-white/10" /><span className="text-[10px] font-extrabold tracking-[.2em] text-[#9db8ad]">{g.group}</span><span className="h-px flex-1 bg-white/10" /></div>{g.items.map((r) => <div key={r.name} className="role-row flex items-center gap-3 rounded-xl px-3 py-2.5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border text-[15px]" style={{ backgroundColor: r.color, borderColor: r.ring, boxShadow: `0 0 0 2px ${r.ring}22` }}>{r.icon}</span><span className="font-bold [overflow-wrap:anywhere]">{r.name}</span><span className="ml-auto hidden h-2.5 w-2.5 shrink-0 rounded-full sm:block" style={{ backgroundColor: r.ring, boxShadow: `0 0 10px ${r.ring}` }} /></div>)}</div>)}</div></div></Reveal>
            <div className="space-y-3">{roles.flatMap((g) => g.items).map((r) => <Reveal key={r.name}><article className="glass card-hover flex items-start gap-4 rounded-2xl p-4 sm:p-5"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border text-xl" style={{ backgroundColor: r.color, borderColor: r.ring }}>{r.icon}</span><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-extrabold [overflow-wrap:anywhere]">{r.name}</h3><span className="rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wider" style={{ color: r.ring, backgroundColor: `${r.ring}1a` }}>ROLE SERVER</span></div><p className="mt-1 leading-relaxed text-[#a9c4b8] [overflow-wrap:anywhere]">{r.desc}</p></div></article></Reveal>)}</div>
          </div>
        </section>

        {/* PERATURAN */}
        <section id="peraturan" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><span className="text-xs font-extrabold tracking-[.22em] text-[#00ffc8]">PERATURAN KOMUNITAS</span><h2 className="mt-3 text-[clamp(2.1rem,5vw,3.6rem)] font-extrabold">Mainnya seru,<br />aturan tetap <span className="jade-text">jalan.</span></h2></div><p className="max-w-sm text-[#a9c4b8]">Biar komunitas tetap nyaman, bersih dari keributan, dan profesional. Baca dulu, baru gas mabar.</p></Reveal>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{rules.map((r,i) => <Reveal key={r.title}><article className="glass card-hover h-full rounded-[24px] p-6"><div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#00d09a]/15 text-[#00ffc8]"><r.icon size={24} /></span><span className="text-4xl font-extrabold text-white/10">{String(i+1).padStart(2,"0")}</span></div><h3 className="mt-5 text-xl font-extrabold leading-tight [overflow-wrap:anywhere]">{r.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#a9c4b8] [overflow-wrap:anywhere]">{r.text}</p></article></Reveal>)}</div>
          <Reveal><div className="mt-5 flex flex-col gap-3 rounded-[22px] border border-amber-300/25 bg-amber-300/[.07] p-5 sm:flex-row sm:items-center"><span className="text-3xl">⚠️</span><p className="text-sm leading-relaxed text-amber-100/90 sm:text-base">Melanggar aturan di atas dapat dikenakan sanksi mulai dari <b>Peringatan (Warning), Timeout, Kick,</b> hingga <b>Pemblokiran (Ban) permanen.</b> <span className="text-white/60">Edit: 14/9/2026</span></p></div></Reveal>
        </section>

        {/* MABAR / CTA */}
        <section id="mabar" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#00d09a] via-[#00b894] to-[#00ffc8] p-[1.5px] shadow-[0_30px_90px_rgba(0,208,154,.22)]"><div className="relative overflow-hidden rounded-[31px] bg-[#04110c] px-5 py-12 text-center sm:px-10 sm:py-16"><div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#00ffc8]/20 blur-3xl" /><div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#00d09a]/25 blur-3xl" /><div className="relative"><span className="inline-flex items-center gap-2 rounded-full bg-[#00d09a]/15 px-3 py-1.5 text-xs font-extrabold text-[#7cffd4]"><Crown size={14} /> SLOT PARTY TERBUKA</span><h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2.2rem,6vw,4.4rem)] font-extrabold">Siap Mabar <span className="jade-text">Bareng?</span></h2><p className="mx-auto mt-4 max-w-xl leading-relaxed text-[#b8d2c8]">Party lo udah nunggu. Satu klik lagi, langsung masuk VC dan kenalan sama circle baru.</p><div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"><a href={DISCORD} target="_blank" rel="noopener" className="jade-btn pulse-ring flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 font-extrabold sm:w-auto">Join Discord Sekarang <ArrowUpRight size={19} /></a><button onClick={copyLink} className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 font-bold hover:border-[#00ffc8] sm:w-auto"><Copy size={17} /> {copied ? "Link tersalin!" : "Salin Link Discord"}</button></div><p className="mt-6 break-all text-sm text-[#9db8ad]"><a href={DISCORD} target="_blank" rel="noopener" className="font-semibold text-[#7cffd4] underline underline-offset-4 [overflow-wrap:anywhere]">{DISCORD}</a></p></div></div></div>
          </Reveal>
        </section>
      </main>

      <footer className="relative border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-9 sm:flex-row sm:items-center sm:px-6"><div className="flex items-center gap-3"><Cube size={38} /><div><p className="font-extrabold">NEXUS <span className="text-[#00ffc8]">COMMUNITY</span></p><p className="mt-1 text-xs text-[#9db8ad]">© 2026 Nexus Community. Mabar • Voice • Ngobrol.</p></div></div><div className="flex flex-wrap items-center gap-4 text-sm font-semibold"><button onClick={() => go("peraturan")} className="text-white/70 hover:text-white">Peraturan</button><button onClick={() => go("roles")} className="text-white/70 hover:text-white">Roles</button><a href={DISCORD} target="_blank" rel="noopener" className="flex items-center gap-1 text-[#00ffc8]">Join Discord <ArrowUpRight size={16} /></a></div></div>
      </footer>

      {/* MOBILE JOIN */}
      <a href={DISCORD} target="_blank" rel="noopener" className="jade-btn fixed bottom-4 left-4 right-4 z-30 flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-extrabold shadow-2xl sm:hidden">Join Discord — Gas Mabar! <ArrowUpRight size={17} /></a>
    </div>
  );
}
