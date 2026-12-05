import { useState, useMemo, useEffect, useRef } from "react";
import { trackPeterPenthouseClick } from "@/lib/analytics";
import { CalculatorInputs, defaultInputs, presets, calculate } from "@/lib/calculator";
import { InputSection } from "@/components/calculator/InputSection";
import { ResultsSection } from "@/components/calculator/ResultsSection";
import { ShareModal } from "@/components/calculator/ShareModal";
import { ArrowDown, ArrowRight, Clock, FileText, Home, ListChecks, Mountain, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/home-hero.webp";
import wakkerImg from "@/assets/home-wakker.webp";
import ppImg from "@/assets/home-peter-penthouse.webp";
import proberenImg from "@/assets/reiziger-proberen.webp";
import weekendImg from "@/assets/reiziger-weekend.webp";
import gezinImg from "@/assets/reiziger-gezin.webp";
import roadtripImg from "@/assets/reiziger-roadtrip.webp";
import { SiteLogo } from "@/components/SiteLogo";
import { useRouteSeo } from "@/seo/useRouteSeo";

const PP_URL = "https://www.peter-penthouse.com/?ref=calculator";

const euro = (n: number) =>
  new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

const travellers = [
  { key: "firsttime", title: "Eerst eens proberen", text: "Een paar keer per jaar weg", img: proberenImg, alt: "Twee vriendinnen lachend in de open achterbak van een auto" },
  { key: "weekend", title: "Weekendjes weg", text: "Vaak er even tussenuit", img: weekendImg, alt: "Vrienden rond een kampvuur naast een auto met daktent bij schemer" },
  { key: "family", title: "Met het gezin", text: "Samen op vakantie", img: gezinImg, alt: "Twee lachende meisjes voor een tent in het bos" },
  { key: "roadtrip", title: "Roadtrip-fanaat", text: "Wekenlang onderweg", img: roadtripImg, alt: "Man zet een daktent op een terreinwagen op in de heuvels" },
];

const guides = [
  { href: "/daktent-vs-hotel", kind: "Vergelijking", title: "Daktent of hotel", text: "Wat kost een nacht echt, met eten en parkeren?" },
  { href: "/daktent-vs-camper", kind: "Vergelijking", title: "Daktent of camper", text: "Kopen tegenover huren, per reis gerekend." },
  { href: "/daktent-huren-of-kopen", kind: "Rekenhulp", title: "Huren of kopen", text: "Vanaf hoeveel nachten wordt kopen goedkoper?" },
  { href: "/tweedehands-daktent", kind: "Rekenhulp", title: "Tweedehands of nieuw", text: "Restwaarde en reparaties meegerekend." },
  { href: "/daktent-op-aanhanger", kind: "Rekenhulp", title: "Daktent op aanhanger", text: "Kosten en welk rijbewijs je nodig hebt." },
  { href: "/peter-penthouse-daktent", kind: "Product", title: "Peter Penthouse", text: "Prijs, specificaties en kosten per nacht." },
];

// Letterlijke fragmenten uit openbare reviews; volledige citaten en bronnen staan in Testimonials.tsx.
const quotes = [
  { text: "Het opzetten en afbreken duurt slechts 30 seconden tot een minuut. De daktent maakt spontaan reizen mogelijk.", who: "Jong stel, iKamper Skycamp", source: "campwerk.nl", url: "https://www.campwerk.nl/ervaring-rapport-maand-beloningen-dak-tent/" },
  { text: "Fantastische rondreis in Schotland gemaakt afgelopen zomer. De daktent was snel opgezet en handig in formaat mee te nemen op de auto.", who: "Marijke Broersma, Jimba Jimba", source: "daktent.nl", url: "https://daktent.nl/over-ons/reviews/" },
  { text: "Eerste ervaring met een daktent, snel en eenvoudig op te zetten en matras ligt heerlijk.", who: "Hans Maathuis, gezin met kinderen", source: "daktent.nl", url: "https://daktent.nl/over-ons/reviews/" },
];

export default function Index() {
  const seo = useRouteSeo("/");
  const [inputs, setInputs] = useState<CalculatorInputs>(() => {
    const saved = localStorage.getItem("daktent-calc-inputs");
    return saved ? { ...defaultInputs, ...JSON.parse(saved) } : defaultInputs;
  });
  const [editedFields, setEditedFields] = useState<string[]>(() => JSON.parse(localStorage.getItem("daktent-calc-edited-fields") || "[]"));
  const [hasInteracted, setHasInteracted] = useState(() => localStorage.getItem("daktent-calc-interacted") === "true");
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLAnchorElement>(null);

  const results = useMemo(() => calculate(inputs), [inputs]);

  useEffect(() => {
    localStorage.setItem("daktent-calc-inputs", JSON.stringify(inputs));
    localStorage.setItem("daktent-calc-edited-fields", JSON.stringify(editedFields));
    localStorage.setItem("daktent-calc-interacted", String(hasInteracted));
  }, [inputs, editedFields, hasInteracted]);

  // Mobiele besparingsbalk: alleen zichtbaar na de hero en zolang de uitkomst zelf niet in beeld is.
  useEffect(() => {
    const vis = { hero: true, result: false };
    const update = () => setShowBar(!vis.hero && !vis.result);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === heroRef.current) vis.hero = e.isIntersecting;
        if (e.target === resultRef.current) vis.result = e.isIntersecting;
      }
      update();
    });
    if (heroRef.current) io.observe(heroRef.current);
    if (resultRef.current) io.observe(resultRef.current);
    return () => io.disconnect();
  }, []);

  // Kom je via een link met #calculator (ook vanaf een artikel) binnen, spring dan naar het begin
  // van dat onderdeel zodra de pagina is opgebouwd; de browser doet dat te vroeg en komt dan verkeerd uit.
  useEffect(() => {
    const jump = () => {
      const id = window.location.hash.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const timers = [0, 250, 800].map(ms => window.setTimeout(jump, ms));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  const handleChange = (updates: Partial<CalculatorInputs>) => {
    setHasInteracted(true);
    setEditedFields(prev => [...new Set([...prev, ...Object.keys(updates)])]);
    setInputs((prev) => ({ ...prev, ...updates }));
    setActivePreset(null);
  };

  const handlePreset = (key: string) => {
    setHasInteracted(true);
    setEditedFields(prev => [...new Set([...prev, ...Object.keys(presets[key].values)])]);
    setActivePreset(key);
    setInputs((prev) => ({ ...prev, ...presets[key].values }));
  };

  const savings = results.totalSavings;
  const profileSavings = useMemo(
    () => Object.fromEntries(travellers.map(t => [t.key, calculate({ ...defaultInputs, ...presets[t.key].values }).totalSavings])),
    [],
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER + HERO: sfeerfoto over de volle breedte */}
      <header className="relative bg-[#13221C] text-[#F4F5F1] overflow-hidden">
        <img
          src={heroImg}
          {...{ fetchpriority: "high" }}
          alt="Auto met opengeklapte Peter Penthouse daktent tussen de dennen in de avondzon"
          width={1200}
          height={675}
          className="absolute inset-0 w-full h-full object-cover object-[62%_50%] md:object-[70%_50%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#13221C]/45 via-[#13221C]/70 to-[#13221C]/90 md:bg-gradient-to-r md:from-[#13221C]/95 md:via-[#13221C]/80 md:via-40% md:to-transparent" />
        <nav className="relative max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <SiteLogo />
          <div className="flex items-center gap-1 sm:gap-6 text-sm">
            <a href="#calculator" className="hidden sm:inline-flex items-center min-h-[44px] text-[#E3EAE5] hover:text-white">Calculator</a>
            <a href="#verder" className="hidden sm:inline-flex items-center min-h-[44px] text-[#E3EAE5] hover:text-white">Vergelijkingen</a>
            <a href="#werkwijze" className="hidden sm:inline-flex items-center min-h-[44px] text-[#E3EAE5] hover:text-white">Werkwijze</a>
            <a href="#calculator" className="sm:hidden inline-flex items-center min-h-[44px] px-4 rounded-lg bg-white/15 font-semibold">Reken uit</a>
          </div>
        </nav>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-28 md:pt-14 md:pb-40">
          <div className="max-w-[600px]">
            <p className="text-[12px] md:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#8FC6A9] mb-3 md:mb-4">Onafhankelijke rekenhulp · gratis · zonder account</p>
            <h1 className="font-display text-[40px] leading-[1.03] md:text-[66px] md:leading-none font-extrabold">{seo.h1}</h1>
            <p className="mt-4 mb-7 text-[17px] md:text-[19px] leading-relaxed text-[#E3EAE5] max-w-[520px]">
              Meer weekenden weg, minder hotelrekeningen. Vul drie dingen in en zie meteen wat jij bespaart tegenover een hotel, camper of caravan.
            </p>
            <a ref={heroRef} href="#calculator" className="inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-xl bg-[#E59A2F] text-[#13221C] font-bold hover:bg-[#f0a843] transition-colors">
              Reken het uit <ArrowDown className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </header>

      {/* CALCULATOR: schuift over de foto heen, invoer en uitkomst direct in beeld */}
      <main id="calculator" className="relative max-w-6xl mx-auto px-4 sm:px-8 -mt-20 md:-mt-28 scroll-mt-3">
        <div className="flex items-center gap-2 mb-4 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 [scrollbar-width:none]">
          <span className="flex-none text-sm font-semibold text-white mr-1">Snel invullen:</span>
          {travellers.map((t) => {
            const on = activePreset === t.key;
            return (
              <button
                key={t.key}
                type="button"
                aria-pressed={on}
                onClick={() => handlePreset(t.key)}
                className={`flex-none inline-flex items-center gap-2 min-h-[44px] pl-1.5 pr-4 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${on ? "bg-white text-[#13221C] border-2 border-[#E59A2F]" : "bg-white/15 text-white border border-white/40 backdrop-blur-sm hover:bg-white/25"}`}
              >
                <img src={t.img} alt="" width={32} height={32} className="w-8 h-8 rounded-full object-cover" />
                {t.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-8">
          <div className="lg:col-span-2 lg:sticky lg:top-6 lg:self-start lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1">
            <InputSection inputs={inputs} onChange={handleChange} editedFields={editedFields} />
          </div>
          <div id="resultaat" ref={resultRef} className="lg:col-span-3 scroll-mt-4">
            <ResultsSection results={results} inputs={inputs} isExample={!hasInteracted} onChoose={() => setHasInteracted(true)} onShare={() => setShareOpen(true)} />
          </div>
        </div>
      </main>

      {/* HERKEN JEZELF: grote sfeerfoto's met de uitkomst per reiziger */}
      <section id="reizigers" className="max-w-6xl mx-auto pt-16 md:pt-24">
        <div className="px-4 sm:px-8">
          <p className="text-[13px] font-semibold tracking-[0.12em] uppercase text-primary mb-2">Herken jij jezelf?</p>
          <h2 className="font-display text-[30px] md:text-[44px] leading-[1.05] font-extrabold">Welke reiziger ben jij?</h2>
          <p className="mt-2 mb-6 text-muted-foreground md:text-[17px] max-w-[620px]">Vier manieren van reizen, elk met een eigen uitkomst. Kies er een en de calculator rekent met dat profiel.</p>
        </div>
        <div className="flex lg:grid lg:grid-cols-4 gap-3 md:gap-5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-8 pb-2 [scrollbar-width:none]">
          {travellers.map((t) => {
            const on = activePreset === t.key;
            const preset = presets[t.key].values;
            const save = profileSavings[t.key];
            return (
              <button
                key={t.key}
                type="button"
                aria-pressed={on}
                onClick={() => { handlePreset(t.key); document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                className={`group relative flex-none w-[250px] lg:w-auto h-[330px] lg:h-[420px] snap-start flex flex-col justify-end overflow-hidden rounded-[20px] bg-[#13221C] text-left ${on ? "ring-4 ring-[#E59A2F]" : ""}`}
              >
                <img src={t.img} alt={t.alt} loading="lazy" width={640} height={704} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent from-25% to-[#13221C]/95 to-80%" />
                <span className="relative flex flex-col gap-1 p-4 lg:p-5 text-white">
                  <span className="text-xs lg:text-[13px] font-semibold tracking-[0.06em] uppercase text-[#BFE3CF] tabular-nums">{preset.nightsPerYear} nachten per jaar</span>
                  <span className="font-display text-[22px] lg:text-2xl font-extrabold leading-tight">{t.title}</span>
                  <span className="text-sm lg:text-[15px] text-[#F4F5F1] tabular-nums">
                    {save > 0 ? `${euro(save)} voordeliger dan hotels in ${preset.years ?? 5} jaar` : "Bij deze aantallen nog niet voordeliger"}
                  </span>
                  <span className="mt-2 text-sm font-bold text-[#F2B960]">Reken met dit profiel →</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* WAAROM */}
      <section id="waarom" className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 md:pt-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <img src={wakkerImg} alt="Uitzicht vanuit het bed van een daktent op een weiland bij zonsopkomst" loading="lazy" width={1000} height={562} className="w-full h-[240px] md:h-[460px] object-cover rounded-2xl" />
          <div>
            <p className="text-[13px] font-semibold tracking-[0.12em] uppercase text-primary mb-2">Waarom een daktent</p>
            <h2 className="font-display text-[32px] md:text-[44px] leading-[1.05] font-extrabold mb-6">Wakker worden waar het mooi is.</h2>
            <ul className="space-y-5">
              {[
                { icon: Mountain, title: "Geen check-in, geen vaste plek", text: "Rijd door tot je een plek vindt die je bevalt, en blijf zolang je wilt." },
                { icon: Clock, title: "Snel staan, snel weer weg", text: "Gebruikers schrijven dat opzetten en inklappen een paar minuten kost." },
                { icon: Home, title: "Hoog en droog slapen", text: "Een vast matras boven de grond, ook na een regenachtige dag." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3.5">
                  <Icon className="w-6 h-6 text-primary flex-none mt-0.5" aria-hidden="true" />
                  <span><strong className="block text-[17px]">{title}</strong><span className="text-muted-foreground leading-relaxed">{text}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}
      <section id="werkwijze" className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 md:pt-20 scroll-mt-4">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { icon: ListChecks, title: "Rekent alleen met jouw invoer", text: "Voorbeeldbedragen zijn gemarkeerd. Er zitten geen verzonnen gemiddelden in de uitkomst." },
            { icon: FileText, title: "Bronnen bij elke vergelijking", text: "Prijzen en controlepunten in de artikelen linken naar de oorspronkelijke bron." },
            { icon: ShieldCheck, title: "Uitgelichte merken staan apart", text: "Een uitgelicht product heeft geen invloed op de berekening." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t-2 border-foreground pt-4">
              <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 mb-1.5 text-lg font-semibold">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VERDER REKENEN */}
      <section id="verder" className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 md:pt-20 scroll-mt-4">
        <h2 className="font-display text-[26px] md:text-[32px] font-bold mb-5">Verder rekenen</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {guides.map((g) => (
            <a key={g.href} href={g.href} className="group flex sm:flex-col items-center sm:items-start justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5 hover:border-primary/40 hover:shadow-md transition-all">
              <span>
                <span className="hidden sm:block text-xs font-semibold tracking-[0.1em] uppercase text-primary mb-2">{g.kind}</span>
                <span className="block font-display text-lg font-bold leading-tight">{g.title}</span>
                <span className="block text-sm text-muted-foreground mt-1">{g.text}</span>
              </span>
              <span className="flex-none text-sm font-semibold text-primary inline-flex items-center gap-1 sm:mt-4">
                <span className="hidden sm:inline">Bekijken</span> <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* UITGELICHT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 md:pt-20">
        <div className="grid md:grid-cols-[1fr_1.2fr] bg-card border border-border rounded-2xl overflow-hidden">
          <img src={ppImg} alt="Peter Penthouse daktent opengeklapt op een stationwagen in het gras" loading="lazy" width={900} height={506} className="w-full h-[200px] md:h-full md:min-h-[300px] object-cover" />
          <div className="p-5 md:p-8">
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#8A5A12] mb-2">Uitgelicht · bevat verwijzingslink</p>
            <h2 className="font-display text-2xl md:text-[28px] font-bold mb-2">Peter Penthouse daktent</h2>
            <p className="text-[#3D4A43] leading-relaxed mb-5">Compleet pakket met zonnepaneel, powerbank en 6 cm matras. € 1.750 bij ophalen in Soerendonk, € 1.900 bezorgd in Nederland en België.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href={PP_URL} target="_blank" rel="noopener sponsored" onClick={() => trackPeterPenthouseClick("home_uitgelicht")} className="inline-flex items-center min-h-[48px] px-5 rounded-xl bg-[#13221C] text-white font-semibold hover:bg-[#22382f]">
                Bekijk bij Peter Penthouse
              </a>
              <a href="/peter-penthouse-daktent" className="inline-flex items-center min-h-[44px] font-semibold text-primary underline underline-offset-4">Specificaties en kosten per nacht</a>
            </div>
            <p className="mt-4 text-[13px] text-muted-foreground">Links naar peter-penthouse.com bevatten een verwijzingscode. Dit heeft geen invloed op de calculator.</p>
          </div>
        </div>
      </section>

      {/* ERVARINGEN */}
      <section id="ervaringen" className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 md:pt-20">
        <h2 className="font-display text-[26px] md:text-[32px] font-bold">Wat daktent-gebruikers elders schrijven</h2>
        <p className="mt-1 mb-5 text-muted-foreground">Citaten uit openbare reviews over verschillende merken. Geen klanten van deze site.</p>
        <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2">
          {quotes.map((q) => (
            <figure key={q.who} className="snap-start min-w-[82%] md:min-w-0 m-0 p-5 md:p-6 bg-card border border-border rounded-2xl flex flex-col gap-4">
              <blockquote className="m-0 leading-relaxed">“{q.text}”</blockquote>
              <figcaption className="mt-auto text-sm text-muted-foreground">
                {q.who} · <a href={q.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{q.source}</a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-20 md:mt-24 bg-[#13221C] text-[#C9D5CE] pt-12 pb-24 lg:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <SiteLogo />
              <p className="mt-3 text-sm leading-relaxed max-w-xs">Onafhankelijke rekenhulp voor wie twijfelt over een daktent. De uitkomst is een indicatie op basis van jouw invoer.</p>
            </div>
            <nav aria-label="Rekenhulpen" className="flex flex-col text-sm [&>a]:py-2">
              <span className="text-[#F4F5F1] font-semibold">Rekenhulpen</span>
              <a href="#calculator" className="hover:text-white">Daktent ROI-calculator</a>
              <a href="/daktent-huren-of-kopen" className="hover:text-white">Huren of kopen</a>
              <a href="/tweedehands-daktent" className="hover:text-white">Tweedehands of nieuw</a>
              <a href="/daktent-op-aanhanger" className="hover:text-white">Daktent op aanhanger</a>
            </nav>
            <nav aria-label="Vergelijkingen" className="flex flex-col text-sm [&>a]:py-2">
              <span className="text-[#F4F5F1] font-semibold">Vergelijkingen</span>
              <a href="/daktent-vs-hotel" className="hover:text-white">Daktent vs hotel</a>
              <a href="/daktent-vs-camper" className="hover:text-white">Daktent vs camper</a>
              <a href="/peter-penthouse-daktent" className="hover:text-white">Peter Penthouse</a>
            </nav>
          </div>
          <p className="mt-10 pt-5 border-t border-[#2B3D35] text-[13px] leading-relaxed">
            © 2026 Daktent ROI Calculator · Werkelijke kosten kunnen afwijken per bestemming en seizoen.<br />
            <span className="opacity-80">Foto’s: Peter Penthouse · Unsplash: Jorge Saavedra, Chris Cordes, Colin + Meg, Logan Weaver.</span>
          </p>
        </div>
      </footer>

      {/* MOBIELE BESPARINGSBALK */}
      <div
        className={`lg:hidden fixed left-0 right-0 bottom-0 z-40 bg-[#13221C] text-[#F4F5F1] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(19,34,28,0.25)] transition-transform duration-300 ${showBar ? "translate-y-0" : "translate-y-full"}`}
        aria-hidden={!showBar}
      >
        <span className="flex flex-col">
          <span className="text-xs text-[#8FC6A9]">Jouw besparing in {inputs.years} jaar</span>
          <span className="font-display text-[22px] font-extrabold tabular-nums">{euro(savings)}</span>
        </span>
        <a href="#resultaat" tabIndex={showBar ? 0 : -1} className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-primary text-white text-sm font-semibold">Naar de uitkomst</a>
      </div>

      <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} results={results} inputs={inputs} />
    </div>
  );
}
