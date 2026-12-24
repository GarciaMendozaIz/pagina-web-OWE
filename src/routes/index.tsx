import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, Menu, X, Instagram, Facebook, MessageCircle, Youtube } from "lucide-react";
import { z } from "zod";
import { t, LINKS, matchesChoreographyGenre, type Lang } from "@/lib/i18n";
import logo from "@/assets/owe-logo.png.asset.json";
import heroVideo from "@/assets/wedding-dance-hero.mp4.asset.json";
import heroPoster from "@/assets/hero-poster.jpg.asset.json";
import coupleImg from "@/assets/couple-dance.jpg.asset.json";

const structuredData = [
  { "@context": "https://schema.org", "@type": "Organization", name: "Our Wedding Experience", alternateName: "Our Wedding Experience by Danceaholic", url: "/", contactPoint: { "@type": "ContactPoint", telephone: "+52 81 1790 7633", contactType: "customer service" } },
  { "@context": "https://schema.org", "@type": "Course", name: t.es.choreo.title, description: t.es.meta.description, inLanguage: ["es", "en"], provider: { "@type": "Organization", name: "Our Wedding Experience" } },
];

export const Route = createFileRoute("/")({
  validateSearch: z.object({ lang: z.string().optional() }),
  head: ({ match }) => {
    const lang: Lang = match.search.lang === "en" ? "en" : "es";
    const m = t[lang].meta;
    return {
      meta: [
        { title: m.title },
        { name: "description", content: m.description },
        { property: "og:title", content: m.title },
        { property: "og:description", content: m.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: lang === "en" ? "/?lang=en" : "/" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "canonical", href: lang === "en" ? "/?lang=en" : "/" },
        { rel: "alternate", hrefLang: "es", href: "/" },
        { rel: "alternate", hrefLang: "en", href: "/?lang=en" },
        { rel: "alternate", hrefLang: "x-default", href: "/" },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
    };
  },
  component: Index,
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const ALL = "__all__";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${shown ? "reveal-in" : ""} ${className}`}>{children}</div>;
}

const SPARKS = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 100, delay: (i * 1.3) % 12, dur: 10 + ((i * 7) % 9), size: 2 + (i % 4),
}));
function Glitter({ count = 22 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {SPARKS.slice(0, count).map((s, i) => (
        <span key={i} className="spark" style={{ left: `${s.left}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />
      ))}
    </div>
  );
}

function SectionHead({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">{eyebrow}</p>}
      <h2 className="font-display text-3xl leading-tight text-navy sm:text-4xl md:text-5xl">{title}</h2>
      <div className="gold-divider mx-auto my-6" />
      {text && <p className="text-base leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

function FilterRow({ label, allLabel, options, value, onChange }: { label: string; allLabel: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label={label}>
      <span className="mr-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{label}</span>
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} aria-pressed={value === o}
          className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${value === o ? "border-transparent bg-gold-gradient text-white shadow-glow" : "border-gold/30 bg-card text-navy hover:border-gold hover:text-gold-deep"}`}>
          {o === ALL ? allLabel : o}
        </button>
      ))}
    </div>
  );
}

function Index() {
  const search = Route.useSearch();
  const [lang, setLang] = useState<Lang>(search.lang === "en" ? "en" : "es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [level, setLevel] = useState(ALL);
  const [genre, setGenre] = useState(ALL);
  const d = t[lang];

  const levels = [ALL, ...Array.from(new Set(d.choreo.cards.map((c) => c.level)))];
  const genres = [ALL, ...Array.from(new Set(d.choreo.cards.flatMap((c) => [...c.genres])))];
  const visible = d.choreo.cards.filter((c) => (level === ALL || c.level === level) && matchesChoreographyGenre(c, genre));

  useEffect(() => {
    if (search.lang) return;
    const saved = localStorage.getItem("owe-lang");
    if (saved === "en" || saved === "es") setLang(saved);
  }, [search.lang]);

  useEffect(() => {
    localStorage.setItem("owe-lang", lang);
    document.documentElement.lang = lang;
    document.title = d.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", d.meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", d.meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", d.meta.description);
  }, [lang, d]);

  const go = (id: string) => {
    setMenuOpen(false); setSvcOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const LangSwitch = () => (
    <div className="flex items-center rounded-full border border-gold/40 p-0.5 text-xs font-semibold" role="group" aria-label="Idioma / Language">
      {(["es", "en"] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 uppercase transition ${lang === l ? "bg-gold-gradient text-white" : "text-navy hover:text-gold-deep"}`}>{l}</button>
      ))}
    </div>
  );

  const services = [
    { id: "coreografias", label: d.nav.choreo },
    { id: "curso-online", label: d.nav.online },
    { id: "curso-presencial", label: d.nav.inPerson },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-background/85 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20">
          <a href="#inicio" onClick={(e) => { e.preventDefault(); go("inicio"); }} aria-label="Our Wedding Experience">
            <img src={logo.url} alt="Our Wedding Experience by Danceaholic" width={960} height={600} className="h-10 w-auto md:h-14" />
          </a>
          <div className="hidden items-center gap-6 md:flex">
            <div className="relative" onMouseLeave={() => setSvcOpen(false)}>
              <button onClick={() => setSvcOpen((v) => !v)} onMouseEnter={() => setSvcOpen(true)} aria-expanded={svcOpen}
                className="flex items-center gap-1 text-sm font-medium text-navy hover:text-gold-deep">
                {d.nav.services} <ChevronDown className={`size-4 transition ${svcOpen ? "rotate-180" : ""}`} />
              </button>
              {svcOpen && (
                <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3">
                  <ul className="rounded-xl border border-gold/30 bg-card p-2 shadow-elegant">
                    {services.map((s) => (
                      <li key={s.id}><button onClick={() => go(s.id)} className="w-full rounded-lg px-4 py-2.5 text-left text-sm text-navy hover:bg-warm">{s.label}</button></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <LangSwitch />
            <button onClick={() => go("coreografias")} className="btn-gold px-5 py-2 text-sm">{d.nav.cta}</button>
          </div>
          <button className="md:hidden text-navy" onClick={() => setMenuOpen((v) => !v)} aria-label={d.nav.menu} aria-expanded={menuOpen}>
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-gold/20 bg-background px-4 pb-6 pt-4 md:hidden">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-deep">{d.nav.services}</p>
            <ul className="mb-4 space-y-1">
              {services.map((s) => (<li key={s.id}><button onClick={() => go(s.id)} className="w-full py-2 text-left text-navy">{s.label}</button></li>))}
            </ul>
            <div className="flex items-center justify-between gap-4">
              <LangSwitch />
              <button onClick={() => go("coreografias")} className="btn-gold px-5 py-2 text-sm">{d.nav.cta}</button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="inicio" className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-20">
          <video className="absolute inset-0 -z-20 size-full object-cover" src={heroVideo.url} poster={heroPoster.url} autoPlay muted loop playsInline aria-hidden />
          <div className="hero-overlay absolute inset-0 -z-10" />
          <Glitter />
          <div className="relative mx-auto max-w-4xl text-center">
            <h1 className="hero-in font-display text-4xl leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">{d.hero.h1}</h1>
            <p className="hero-in mx-auto mt-6 max-w-2xl text-base text-white/90 sm:text-lg" style={{ animationDelay: "150ms" }}>{d.hero.sub}</p>
            <div className="hero-in mt-10" style={{ animationDelay: "300ms" }}>
              <button onClick={() => go("coreografias")} className="btn-gold px-8 py-4 text-base">{d.hero.cta}</button>
            </div>
            <p className="hero-in mx-auto mt-10 max-w-3xl text-sm leading-relaxed text-gold-light" style={{ animationDelay: "450ms" }}>
              <span aria-hidden className="mr-2 text-gold-light/60">—</span>
              {d.hero.chips.map((c, i) => (
                <span key={c}>{i > 0 && <span aria-hidden className="mx-2 text-gold-light/60">—</span>}{c}</span>
              ))}
              <span aria-hidden className="ml-2 text-gold-light/60">—</span>
            </p>
          </div>
        </section>

        {/* CHOREOGRAPHIES */}
        <section id="coreografias" className="relative scroll-mt-20 px-4 py-24 sm:px-6">
          <Glitter count={10} />
          <div className="relative mx-auto max-w-6xl">
            <SectionHead eyebrow={d.choreo.eyebrow} title={d.choreo.title} text={d.choreo.text} />
            <div className="mb-10 flex flex-col items-center gap-3">
              <FilterRow label={d.choreo.levelFilter} allLabel={d.choreo.all} options={levels} value={level} onChange={setLevel} />
              <FilterRow label={d.choreo.genreFilter} allLabel={d.choreo.all} options={genres} value={genre} onChange={setGenre} />
            </div>
            {visible.length === 0 ? (
              <div className="mx-auto max-w-xl rounded-2xl border border-gold/20 bg-card p-8 text-center shadow-soft">
                <p className="text-muted-foreground">{d.choreo.empty}</p>
                <button onClick={() => { setLevel(ALL); setGenre(ALL); }} className="btn-gold mt-5 px-6 py-2.5 text-sm">{d.choreo.reset}</button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((c, i) => (
                  <Reveal key={c.song}>
                    <article className="group h-full overflow-hidden rounded-2xl border border-gold/20 bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
                      <div className="relative aspect-video overflow-hidden bg-warm">
                        <img src={c.image ?? (i % 2 ? coupleImg.url : heroPoster.url)} alt={`${c.genres.join(", ")}: ${c.song}`} loading="lazy" width={1920} height={1080} className="size-full object-cover transition duration-700 group-hover:scale-105" />
                        <span className="absolute inset-0 flex items-center justify-center bg-navy/20">
                          <span className="flex size-14 items-center justify-center rounded-full bg-white/90 text-gold-deep shadow-lg">▶</span>
                        </span>
                      </div>
                      <div className="p-6">
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-widest text-gold-deep">
                          {c.genres.map((cardGenre) => <span key={cardGenre}>{cardGenre}</span>)}
                        </div>
                        <h3 className="mt-2 font-display text-2xl text-navy">{c.song}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{d.choreo.level}: {c.level}</p>
                        <a href={"href" in c ? c.href : LINKS.choreo} {...ext} className="btn-gold mt-5 block w-full px-5 py-3 text-center text-sm">{d.choreo.buy}</a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
            <Reveal className="mx-auto mt-12 max-w-3xl rounded-2xl border border-gold/25 bg-card p-8 text-center shadow-soft">
              <h3 className="font-display text-2xl leading-snug text-navy">{d.choreo.custom.title}</h3>
              <a href={LINKS.customSong} {...ext} className="btn-gold mt-6 inline-flex items-center gap-2 px-7 py-3 text-sm"><MessageCircle className="size-5" />{d.choreo.custom.cta}</a>
            </Reveal>
            <Reveal className="mx-auto mt-16 max-w-3xl rounded-2xl bg-section-gradient p-8 text-center">
              <h3 className="font-display text-2xl text-navy">{d.choreo.seoTitle}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{d.choreo.seo}</p>
            </Reveal>
          </div>
        </section>

        {/* ONLINE */}
        <section id="curso-online" className="scroll-mt-20 bg-warm px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHead eyebrow={d.online.eyebrow} title={d.online.title} text={d.online.text} />
            <div className="grid items-center gap-8 md:grid-cols-3">
              {d.online.packages.map((p, i) => {
                const featured = i === 1;
                const href = [LINKS.pkg1, LINKS.pkg2, LINKS.pkg3][i] ?? LINKS.pkg1;
                return (
                  <Reveal key={p.name}>
                    <div className={featured ? "gold-frame rounded-3xl p-[2px] shadow-glow md:scale-105" : ""}>
                      <div className={`relative flex h-full flex-col rounded-3xl bg-card p-8 ${featured ? "" : "border border-gold/20 shadow-soft"}`}>
                        {featured && <span className="bg-gold-gradient absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white">{d.online.recommended}</span>}
                        <h3 className="font-display text-2xl text-navy">{p.name}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                        <p className="mt-6 font-display text-4xl text-navy">{p.price}<span className="ml-1 font-sans text-sm text-muted-foreground">MXN</span></p>
                        <ul className="mt-6 flex-1 space-y-3">
                          {p.perks.map((k) => (<li key={k} className="flex gap-3 text-sm"><Check className="size-5 shrink-0 text-gold" />{k}</li>))}
                        </ul>
                        <a href={href} {...ext} className="btn-gold mt-8 block px-5 py-3 text-center text-sm">{d.online.cta}</a>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* IN PERSON */}
        <section id="curso-presencial" className="scroll-mt-20 px-4 py-24 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
            <Reveal>
              <img src={coupleImg.url} alt={d.inPerson.alt} loading="lazy" width={1920} height={1080} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant" />
            </Reveal>
            <Reveal>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">{d.inPerson.eyebrow}</p>
              <h2 className="font-display text-3xl text-navy sm:text-4xl">{d.inPerson.title}</h2>
              <div className="gold-divider my-6" />
              <p className="leading-relaxed text-muted-foreground">{d.inPerson.text}</p>
              <a href={LINKS.whatsapp} {...ext} className="btn-gold mt-8 inline-flex items-center gap-2 px-7 py-3 text-sm"><MessageCircle className="size-5" />{d.inPerson.cta}</a>
            </Reveal>
          </div>
        </section>

        {/* HOW */}
        <section className="bg-section-gradient px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <SectionHead title={d.how.title} />
            <ol className="grid gap-8 md:grid-cols-3">
              {d.how.steps.map((s, i) => (
                <Reveal key={s.t} className="text-center">
                  <span className="bg-gold-gradient mx-auto flex size-14 items-center justify-center rounded-full font-display text-2xl text-white shadow-glow">{i + 1}</span>
                  <h3 className="mt-5 font-display text-2xl text-navy">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHead title={d.testimonials.title} />
            <div className="grid gap-6 md:grid-cols-3">
              {d.testimonials.items.map((x) => (
                <Reveal key={x.a}>
                  <figure className="h-full rounded-2xl border border-gold/20 bg-card p-8 shadow-soft">
                    <p className="text-gold text-lg" aria-hidden>★★★★★</p>
                    <blockquote className="mt-4 font-display text-lg italic text-navy">“{x.q}”</blockquote>
                    <figcaption className="mt-4 text-sm font-semibold text-gold-deep">— {x.a}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-warm px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <SectionHead title={d.faq.title} />
            <div className="space-y-4">
              {d.faq.items.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-gold/20 bg-card p-6 shadow-soft">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <h3 className="font-display text-xl text-navy">{f.q}</h3>
                    <ChevronDown className="size-5 shrink-0 text-gold transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden px-4 py-24 text-center sm:px-6">
          <Glitter count={14} />
          <Reveal className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl text-navy sm:text-5xl">{d.final.title}</h2>
            <div className="gold-divider mx-auto my-6" />
            <p className="text-muted-foreground">{d.final.text}</p>
            <button onClick={() => go("coreografias")} className="btn-gold mt-8 px-8 py-4">{d.final.cta}</button>
          </Reveal>
        </section>
      </main>

      <footer className="bg-ink px-4 py-14 text-center sm:px-6">
        <img src={logo.url} alt="Our Wedding Experience" loading="lazy" width={960} height={600} className="mx-auto h-16 w-auto invert" />
        <div className="gold-divider mx-auto my-6" />
        <div className="flex justify-center gap-4">
          {[
            { href: LINKS.instagram, label: "Instagram", Icon: Instagram },
            { href: LINKS.facebook, label: "Facebook", Icon: Facebook },
            { href: LINKS.youtube, label: "YouTube", Icon: Youtube },
            { href: LINKS.whatsappInfo, label: d.footer.whatsapp, Icon: MessageCircle },
          ].map(({ href, label, Icon }) => (
            <a key={label} href={href} {...ext} aria-label={label} className="flex size-11 items-center justify-center rounded-full border border-gold/50 text-gold-light transition hover:bg-gold hover:text-ink"><Icon className="size-5" /></a>
          ))}
        </div>
        <p className="mt-8 text-xs text-white/60">© {new Date().getFullYear()} Our Wedding Experience by Danceaholic. {d.footer.rights}</p>
      </footer>
    </div>
  );
}
