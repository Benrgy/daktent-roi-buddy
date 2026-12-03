import { useMemo, useState } from "react";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { PeterPenthouseCta } from "@/components/calculator/PeterPenthouseSpotlight";
import { Button } from "@/components/ui/button";
import { aanhangerKosten, aanhangerVoorbeeld, rijbewijsVoorCombinatie, type AanhangerKostenInput } from "@/lib/daktentAanhanger";
import { useRouteSeo } from "@/seo/useRouteSeo";
import { SITE_URL } from "@/seo/routesMeta";
import heroImg from "@/assets/daktent-op-aanhanger.webp";
import { ChevronDown } from "lucide-react";

const tocItems = [
  { id: "intro", label: "Kort antwoord" },
  { id: "rijbewijs", label: "Welk rijbewijs?" },
  { id: "kosten", label: "Wat kost het?" },
  { id: "wanneer", label: "Wanneer is het slim?" },
  { id: "niet", label: "Wanneer niet?" },
  { id: "ombouwen", label: "Eigen aanhanger ombouwen" },
  { id: "ervaringen", label: "Ervaringen" },
  { id: "faq", label: "Veelgestelde vragen" },
  { id: "bronnen", label: "Bronnen" },
];

const euro = (value: number, decimals = 0) =>
  new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
const kg = (value: number) => `${new Intl.NumberFormat("nl-NL").format(value)} kg`;
const inputClass = "w-full rounded-lg border border-input bg-card px-3 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring";
const toNumber = (value: string) => (value.trim() === "" ? NaN : Number(value));

type KostenVeld = keyof AanhangerKostenInput;
const kostenVelden: { key: KostenVeld; label: string; hint: string }[] = [
  { key: "tentPrijs", label: "Prijs daktent", hint: "voorbeeldwaarde, zelfde als de hoofdcalculator" },
  { key: "dakdragersAuto", label: "Dakdragers voor de auto", hint: "voorbeeldwaarde, zelfde als de hoofdcalculator" },
  { key: "aanhangerPrijs", label: "Bagagewagen met deksel", hint: "voorbeeld: nieuwe Anssems GTB750 VT1, incl. btw. Heb je er al een? Vul 0 in." },
  { key: "montageAanhanger", label: "Dwarsdragers en steunpoten op de aanhanger", hint: "voorbeeld: RVS-dakdragers € 169,99 plus set van 2 steunpoten € 98, zelf monteren" },
  { key: "trailerPrijs", label: "Kant-en-klare daktenttrailer", hint: "voorbeeld: Daktent.nl-trailer standaard, incl. € 289 leges" },
];

export default function DaktentOpAanhanger() {
  const seo = useRouteSeo("/daktent-op-aanhanger");
  const [autoMassa, setAutoMassa] = useState("2000");
  const [aanhangerMassa, setAanhangerMassa] = useState("750");
  const [kosten, setKosten] = useState<Record<KostenVeld, string>>(
    () => Object.fromEntries(Object.entries(aanhangerVoorbeeld).map(([k, v]) => [k, String(v)])) as Record<KostenVeld, string>,
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const rijbewijs = useMemo(() => rijbewijsVoorCombinatie(toNumber(autoMassa), toNumber(aanhangerMassa)), [autoMassa, aanhangerMassa]);
  const uitkomst = useMemo(
    () => aanhangerKosten(Object.fromEntries(Object.entries(kosten).map(([k, v]) => [k, toNumber(v)])) as unknown as AanhangerKostenInput),
    [kosten],
  );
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

  const setKostenVeld = (key: KostenVeld, value: string) => {
    setHasInteracted(true);
    setKosten(previous => ({ ...previous, [key]: value }));
  };

  return (
    <ArticleLayout
      title={seo.h1}
      subtitle="Op de auto, op je eigen aanhanger of op een kant-en-klare trailer? Reken het uit."
      heroImage={heroImg}
      heroAlt="Auto met een aanhanger waarop een ingeklapte daktent ligt, op een zandweg (foto: Sincerely Media, Unsplash)"
      tocItems={tocItems}
      publishDate="4 december 2026"
      readTime="6 min"
      breadcrumbLabel="Daktent op aanhanger"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section id="intro" className="rounded-lg border border-border bg-primary/5 px-6 py-1">
        <h2>Kort antwoord</h2>
        <p>{seo.summary}</p>
      </section>

      <section id="rijbewijs">
        <h2>Welk rijbewijs heb je nodig?</h2>
        <p>
          Voor het rijbewijs telt de <strong>toegestane maximummassa</strong>: het lege gewicht plus het laadvermogen, zoals op de
          kentekenbewijzen staat. Wat er op dat moment echt in de auto of op de aanhanger ligt, maakt niet uit. De maximummassa van je auto
          vind je op het kentekenbewijs of in het{" "}
          <a href="https://ovi.rdw.nl/" target="_blank" rel="noopener">kentekenregister van de RDW</a>.
        </p>
        <div className="not-prose my-6 rounded-2xl border border-border bg-card p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="auto-massa" className="block text-sm font-semibold text-foreground mb-2">Toegestane maximummassa auto (kg)</label>
              <input id="auto-massa" type="number" inputMode="numeric" min="1" value={autoMassa} onChange={e => setAutoMassa(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="aanhanger-massa" className="block text-sm font-semibold text-foreground mb-2">Toegestane maximummassa aanhanger (kg)</label>
              <input id="aanhanger-massa" type="number" inputMode="numeric" min="1" value={aanhangerMassa} onChange={e => setAanhangerMassa(e.target.value)} className={inputClass} />
            </div>
          </div>
          {rijbewijs ? (
            <div role="status" className="rounded-xl bg-primary/10 p-4">
              <p className="text-sm text-muted-foreground">Samen {kg(rijbewijs.totaal)}</p>
              <p className="font-display text-2xl font-extrabold text-foreground">Rijbewijs {rijbewijs.rijbewijs}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {rijbewijs.eigenKenteken
                  ? "De aanhanger is zwaarder dan 750 kg en heeft een eigen (geel) kenteken."
                  : "De aanhanger is niet zwaarder dan 750 kg en rijdt met een witte plaat met het kenteken van je auto."}
              </p>
            </div>
          ) : (
            <p role="alert" className="text-sm text-danger">Vul voor allebei een gewicht in tussen 1 en 3.500 kg.</p>
          )}
          <p className="text-xs text-muted-foreground">Controleer ook het trekgewicht en de kogeldruk van je trekhaak: die moeten het gewicht van de beladen aanhanger aankunnen.</p>
        </div>
      </section>

      <section id="kosten">
        <h2>Wat kost een daktent op een aanhanger?</h2>
        <p>
          Hieronder vergelijk je drie routes: de tent op je auto, op een bagagewagen die je ombouwt, of op een trailer die er speciaal voor
          gemaakt is. Alle bedragen zijn voorbeelden; vul je eigen prijzen in.
        </p>
        <div className="not-prose my-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {kostenVelden.map(veld => (
              <div key={veld.key}>
                <label htmlFor={`k-${veld.key}`} className="block text-sm font-semibold text-foreground mb-1">{veld.label} (€)</label>
                <p id={`k-${veld.key}-hint`} className="text-xs text-muted-foreground mb-2">{veld.hint}</p>
                <input id={`k-${veld.key}`} type="number" min="0" step="any" value={kosten[veld.key]} aria-describedby={`k-${veld.key}-hint`} onChange={e => setKostenVeld(veld.key, e.target.value)} className={inputClass} />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="k-jaren" className="block text-sm font-semibold text-foreground mb-2">Jaren</label>
                <input id="k-jaren" type="number" min="1" step="any" value={kosten.jaren} onChange={e => setKostenVeld("jaren", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label htmlFor="k-nachten" className="block text-sm font-semibold text-foreground mb-2">Nachten per jaar</label>
                <input id="k-nachten" type="number" min="1" step="any" value={kosten.nachtenPerJaar} onChange={e => setKostenVeld("nachtenPerJaar", e.target.value)} className={inputClass} />
              </div>
            </div>
          </div>
          {!hasInteracted && <p className="text-sm text-muted-foreground">Voorbeeld met standaardwaarden. Vul je eigen prijzen in voor jouw uitkomst.</p>}
          {uitkomst ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {([
                  ["Op de auto", uitkomst.auto],
                  ["Eigen aanhanger", uitkomst.eigenAanhanger],
                  ["Daktenttrailer", uitkomst.trailer],
                ] as const).map(([label, route]) => (
                  <div key={label} className="rounded-xl border border-border bg-card p-4">
                    <p className="text-sm font-semibold text-foreground">{label}</p>
                    <p className="mt-2 font-display text-2xl font-extrabold text-foreground tabular-nums">{euro(route.aanschaf)}</p>
                    <p className="text-sm text-muted-foreground tabular-nums">{euro(route.perNacht, 2)} per nacht over {uitkomst.nachten} nachten</p>
                  </div>
                ))}
              </div>
              <p role="status" className="font-semibold text-foreground">
                {uitkomst.meerkostenAanhanger === 0
                  ? "Met een aanhanger die je al hebt, kost de aanhangerroute niets extra tegenover de tent op je auto."
                  : `Een eigen aanhanger kost ${euro(uitkomst.meerkostenAanhanger)} meer dan de tent op je auto, een kant-en-klare trailer ${euro(uitkomst.meerkostenTrailer)} meer.`}
              </p>
              <p className="text-sm text-muted-foreground">
                Niet meegerekend: wat je de aanhanger later nog oplevert bij verkoop, en extra brandstof. Een aanhanger heb je wel vaker nodig
                dan alleen op vakantie.
              </p>
            </>
          ) : (
            <p role="alert" className="text-sm text-danger">Vul alle bedragen in (0 of meer), minstens 1 jaar en minstens 1 nacht per jaar.</p>
          )}
        </div>
      </section>

      <section id="wanneer"><h2>{sections[0]?.heading}</h2><p>{sections[0]?.text}</p></section>
      <section id="niet"><h2>{sections[1]?.heading}</h2><p>{sections[1]?.text}</p></section>

      <section id="ombouwen">
        <h2>{sections[2]?.heading}</h2>
        <ul>{sections[2]?.text.split("\n").map(item => <li key={item}>{item}</li>)}</ul>
        <p>
          Ter vergelijking: de daktenttrailer van Daktent.nl heeft een deksel die gesloten 250 kg kan dragen, weegt leeg ongeveer 330 kg en
          heeft een maximaal totaalgewicht van 1.000 kg. Hij heeft dus een eigen kenteken. Met een auto van 1.600 kg maximummassa kom je samen
          op 2.600 kg, en dat mag met rijbewijs B.
        </p>
      </section>

      <section id="ervaringen">
        <h2>Wat gebruikers zeggen</h2>
        <p>
          Op Reddit vertellen kampeerders die hun daktent naar een aanhanger verhuisden vooral over het gemak. Eén gebruiker schrijft dat het
          grootste voordeel is dat je je kamp niet hoeft af te breken als je weg wilt. Een ander noemt de nadelen: zijn elektrische auto haalt
          minder kilometers met de aanhanger erachter, en op sommige campings weten ze niet waar ze hem moeten neerzetten. Een Nederlandse
          kampeerder op r/kamperen noemt als nadeel van de tent op de auto dat je hem steeds moet inklappen als je langer op één plek staat en
          veel met de auto weg wilt. Zij hadden hem daarom op een aanhanger, omdat dat beter bij hun manier van reizen paste.
        </p>
      </section>

      <section id="faq">
        <h2>Veelgestelde vragen</h2>
        <div className="not-prose space-y-2">
          {seo.faq?.map((item, index) => (
            <div key={item.q} className="rounded-lg border border-border overflow-hidden">
              <Button variant="ghost" aria-expanded={openFaq === index} aria-controls={`aanh-faq-${index}`} onClick={() => setOpenFaq(previous => (previous === index ? null : index))} className="w-full h-auto justify-between whitespace-normal text-left px-5 py-4">
                <span>{item.q}</span><ChevronDown className="shrink-0" />
              </Button>
              {openFaq === index && <div id={`aanh-faq-${index}`} className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>

      <section id="bronnen">
        <h2>Bronnen</h2>
        <ul>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/rijbewijs/vraag-en-antwoord/met-welk-rijbewijs-mag-ik-een-motorvoertuig-met-aanhangwagen-besturen" target="_blank" rel="noopener">Rijksoverheid: met welk rijbewijs mag ik een motorvoertuig met aanhangwagen besturen?</a></li>
          <li><a href="https://www.rijksoverheid.nl/vraag-en-antwoord/auto/wat-voor-kentekenplaat-heb-ik-nodig-voor-mijn-aanhangwagen-of-caravan" target="_blank" rel="noopener">Rijksoverheid: wat voor kentekenplaat heb ik nodig voor mijn aanhangwagen?</a></li>
          <li><a href="https://wetten.overheid.nl/BWBR0004825/" target="_blank" rel="noopener">RVV 1990, artikel 21 en 22: maximumsnelheden</a></li>
          <li><a href="https://daktent.nl/product/daktenttrailer/" target="_blank" rel="noopener">Daktent.nl: prijs daktenttrailer en legeskosten</a> en <a href="https://daktent.nl/daktenttrailer/" target="_blank" rel="noopener">maten en gewichten</a> (verkoper)</li>
          <li><a href="https://www.marktplaats.nl/v/auto-diversen/aanhangers-en-bagagewagens/a1528884551-anssems-bagagewagen-gtb750-vt1-211x126x83cm" target="_blank" rel="noopener">Heudra Aanhangwagens: Anssems GTB750 VT1, € 3.339,60 incl. btw</a> (dealer, prijs bekeken op 4 december 2026)</li>
          <li><a href="https://www.heudra-aanhangwagens.nl/accessoires/dakdragers-en-fietsendragers/" target="_blank" rel="noopener">Heudra Aanhangwagens: RVS-dakdragers 138 cm voor een Anssems-bagagewagen van 126 cm breed, vanaf € 169,99 incl. btw</a> (dealer, bekeken op 4 december 2026)</li>
          <li><a href="https://www.aanhangwagendirect.nl/products/set-van-2-kantelbare-uitdraaibare-steunpoten-60-mm" target="_blank" rel="noopener">Aanhangwagendirect: set van twee uitdraaibare steunpoten, € 98 incl. btw</a> (webwinkel, actieprijs bekeken op 4 december 2026; normaal € 122)</li>
          <li><a href="https://www.reddit.com/r/rooftoptents/comments/1r1j75x/anyone_running_their_rooftop_tent_on_a_trailer/" target="_blank" rel="noopener">Reddit r/rooftoptents: daktent op een trailer in plaats van op de auto</a></li>
          <li><a href="https://www.reddit.com/r/kamperen/comments/1u7hjyf/advies_aanschaf_daktent/" target="_blank" rel="noopener">Reddit r/kamperen: advies aanschaf daktent</a></li>
        </ul>
      </section>

      <p>Wil je eerst weten of een daktent zich überhaupt terugverdient? <a href="/#calculator">Naar de hoofdcalculator →</a></p>
      <PeterPenthouseCta />
    </ArticleLayout>
  );
}
