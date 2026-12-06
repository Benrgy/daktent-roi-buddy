import { useMemo, useState } from "react";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { PeterPenthouseCta } from "@/components/calculator/PeterPenthouseSpotlight";
import { Button } from "@/components/ui/button";
import { tweedehandsDaktent, tweedehandsVoorbeeld, type TentKostenInput } from "@/lib/tweedehandsDaktent";
import { useRouteSeo } from "@/seo/useRouteSeo";
import { SITE_URL } from "@/seo/routesMeta";
import heroImg from "@/assets/hero-bg.jpg";
import { ChevronDown } from "lucide-react";

const tocItems = [
  { id: "intro", label: "Kort antwoord" },
  { id: "rekenhulp", label: "Rekenhulp" },
  { id: "tweedehands", label: "Wanneer is tweedehands slim?" },
  { id: "nieuw", label: "Wanneer is nieuw slim?" },
  { id: "bezichtigen", label: "Waar let je op?" },
  { id: "auto", label: "Past hij op jouw auto?" },
  { id: "faq", label: "Veelgestelde vragen" },
  { id: "bronnen", label: "Bronnen" },
];
const euro = (value: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
const fields: { key: keyof TentKostenInput; label: string; amount: boolean }[] = [
  { key: "purchasePrice", label: "Aankoopprijs (€)", amount: true },
  { key: "years", label: "Jaren dat je hem gebruikt", amount: false },
  { key: "resaleValue", label: "Verwachte verkoopprijs aan het eind (€)", amount: true },
  { key: "extraCosts", label: "Extra kosten voor reparatie of onderdelen (€)", amount: true },
];
type Column = "nieuw" | "tweedehands";
type Values = Record<keyof TentKostenInput, string>;
const strings = (input: TentKostenInput) => Object.fromEntries(Object.entries(input).map(([key, value]) => [key, String(value)])) as Values;
const numbers = (input: Values) => Object.fromEntries(Object.entries(input).map(([key, value]) => [key, value.trim() === "" ? NaN : Number(value)])) as unknown as TentKostenInput;
const numberInputClass = "w-full rounded-lg border border-input bg-card px-3 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

export default function TweedehandsDaktent() {
  const seo = useRouteSeo("/tweedehands-daktent");
  const [values, setValues] = useState({ nieuw: strings(tweedehandsVoorbeeld.nieuw), tweedehands: strings(tweedehandsVoorbeeld.tweedehands) });
  const [nights, setNights] = useState(String(tweedehandsVoorbeeld.nightsPerYear));
  const [hasInteracted, setHasInteracted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const result = useMemo(() => tweedehandsDaktent(numbers(values.nieuw), numbers(values.tweedehands), nights.trim() === "" ? NaN : Number(nights)), [values, nights]);
  const sections = seo.staticSections ?? [];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: seo.title, url: seo.canonical, description: seo.description, inLanguage: "nl", isPartOf: { "@type": "WebSite", name: "Daktent ROI Calculator", url: `${SITE_URL}/` } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: seo.breadcrumbLabel, item: seo.canonical },
      ] },
    ],
  };
  return <ArticleLayout title={seo.h1} subtitle="Is een gebruikte daktent goedkoper per nacht? Reken het uit." heroImage={heroImg} heroAlt="Daktent bij zonsondergang in de bergen (sfeerbeeld)" tocItems={tocItems} publishDate="2 december 2026" readTime="Variabele" breadcrumbLabel="Tweedehands daktent">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section id="intro" className="rounded-lg border border-border bg-primary/5 px-6 py-1">
      <h2>Kort antwoord</h2><p>{seo.summary}</p>
    </section>
    <section id="rekenhulp">
      <h2>Rekenhulp: nieuw of tweedehands</h2>
      <div className="not-prose my-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {(["nieuw", "tweedehands"] as const).map(column => <fieldset key={column} className="min-w-0 space-y-5">
            <legend className="font-display text-xl font-bold text-foreground mb-4">{column === "nieuw" ? "Nieuw" : "Tweedehands"}</legend>
            {fields.map(field => {
              const id = `${column}-${field.key}`;
              const invalid = values[column][field.key].trim() === "" || !Number.isFinite(Number(values[column][field.key])) || Number(values[column][field.key]) < (field.amount ? 0 : 1);
              return <div key={field.key}>
                <label htmlFor={id} className="block text-sm font-semibold text-foreground mb-2">{field.label}</label>
                {field.amount && <p id={`${id}-example`} className="text-xs text-muted-foreground mb-2">voorbeeldwaarde</p>}
                <input id={id} type="number" required min={field.amount ? 0 : 1} step={field.amount ? "0.01" : "any"} value={values[column][field.key]} aria-invalid={invalid} aria-describedby={field.amount ? `${id}-example` : undefined} onChange={event => {
                  setHasInteracted(true);
                  setValues(previous => ({ ...previous, [column]: { ...previous[column], [field.key]: event.target.value } }));
                }} className={numberInputClass} />
              </div>;
            })}
          </fieldset>)}
        </div>
        <div>
          <label htmlFor="used-nights" className="block text-sm font-semibold text-foreground mb-2">Nachten per jaar</label>
          <input id="used-nights" type="number" required min="1" step="any" value={nights} aria-invalid={nights.trim() === "" || !Number.isFinite(Number(nights)) || Number(nights) < 1} onChange={event => { setHasInteracted(true); setNights(event.target.value); }} className={numberInputClass} />
        </div>
        {!hasInteracted && <p className="text-sm text-muted-foreground">Voorbeeld met standaardwaarden. Vul je eigen prijzen in voor jouw uitkomst.</p>}
        {result ? <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-border py-5">
            {(["nieuw", "tweedehands"] as const).map(column => <div key={column}>
              <h3 className="font-display text-lg font-bold text-foreground mb-3">{column === "nieuw" ? "Nieuw" : "Tweedehands"}</h3>
              <dl className="space-y-4">
                {([
                  ["Netto kosten", result[column].net],
                  ["Kosten per jaar", result[column].perYear],
                  ["Kosten per nacht", result[column].perNight],
                ] as const).map(([label, value]) => <div key={label}><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-1 text-xl font-bold text-foreground tabular-nums">{euro(value)}</dd></div>)}
              </dl>
            </div>)}
          </div>
          <p role="status" className="font-semibold text-foreground">{result.cheaper ? `Per nacht is ${result.cheaper} ${euro(result.difference)} goedkoper.` : "Per nacht kosten ze evenveel."}</p>
        </> : <p role="alert" className="text-sm text-danger">Vul alle velden in met niet-negatieve bedragen en minimaal 1 jaar en 1 nacht per jaar.</p>}
      </div>
    </section>
    {sections.slice(0, 2).map((section, index) => <section id={index === 0 ? "tweedehands" : "nieuw"} key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p></section>)}
    <section id="bezichtigen">
      <h2>{sections[2]?.heading}</h2>
      <ul>{sections[2]?.text.split("\n").map(item => <li key={item}>{item}</li>)}</ul>
      <p>Zet de tent bij de verkoper helemaal open en weer dicht voordat je betaalt.</p>
    </section>
    <section id="auto">
      <h2>Past hij op jouw auto?</h2>
      <p>Controleer net als bij een nieuwe tent het dynamisch daklast van je auto en de dakdragers, en tel het gewicht van de tent en de dakdragers bij elkaar op. Meer hierover lees je op <a href="/daktent-huren-of-kopen">onze pagina over huren of kopen</a>. Te weinig daklast? <a href="/daktent-op-aanhanger">Lees wat een daktent op een aanhanger kost.</a></p>
    </section>
    <section id="faq">
      <h2>Veelgestelde vragen</h2>
      <div className="not-prose space-y-2">
        {seo.faq?.map((item, index) => <div key={item.q} className="rounded-lg border border-border overflow-hidden">
          <Button variant="ghost" aria-expanded={openFaq === index} aria-controls={`used-faq-${index}`} onClick={() => setOpenFaq(previous => previous === index ? null : index)} className="w-full h-auto justify-between whitespace-normal text-left px-5 py-4">
            <span>{item.q}</span><ChevronDown className="shrink-0" />
          </Button>
          {openFaq === index && <div id={`used-faq-${index}`} className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">{index === 2 ? <a href="/daktent-huren-of-kopen" className="text-primary hover:underline">{item.a}</a> : item.a}</div>}
        </div>)}
      </div>
    </section>
    <section id="bronnen">
      <h2>Bronnen</h2>
      <ul>
        <li><a href="https://forum.expeditionportal.com/goto/post?id=2646989" target="_blank" rel="noopener">Expedition Portal-forum: Used RTT's - what to look for?</a></li>
        <li><a href="https://www.campwerk.co.uk/?p=132682" target="_blank" rel="noopener">Campwerk: tweedehands daktent kopen</a> (verkoper van nieuwe daktenten)</li>
        <li><a href="https://tentopdak.nl/blog/zo-onderhoud-je-je-daktent-en-gaat-ie-jaren-mee/" target="_blank" rel="noopener">TENTOPDAK.nl: zo onderhoud je je daktent</a> (verkoper; gasveren en schoonmaken)</li>
        <li><a href="https://vdlhapro.com/nieuws/hoe-zorg-je-dat-je-matras-droog-blijft-in-een-daktent/" target="_blank" rel="noopener">VDL Hapro: hoe zorg je dat je matras droog blijft in een daktent?</a> (fabrikant; schimmel onder het matras)</li>
      </ul>
    </section>
    <p><a href="/#calculator">Naar de hoofdcalculator →</a></p>
    <PeterPenthouseCta />
  </ArticleLayout>;
}