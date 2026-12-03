// Rekenmodel voor de pagina "daktent op aanhanger". Los van de hoofdcalculator,
// zodat wijzigingen hier de ROI-berekening niet raken.

export type Rijbewijs = "B" | "B+ (code 96)" | "BE";

export interface RijbewijsUitkomst {
  rijbewijs: Rijbewijs;
  /** Som van de toegestane maximummassa's van auto en aanhanger. */
  totaal: number;
  /** Boven 750 kg toegestane maximummassa heeft de aanhanger een eigen kenteken. */
  eigenKenteken: boolean;
}

/**
 * Welk rijbewijs je minimaal nodig hebt, volgens de regels van Rijksoverheid.
 * Het gaat om de toegestane maximummassa's op de kentekenbewijzen (leeg gewicht plus laadvermogen),
 * niet om het werkelijke gewicht. De trekhaak en het trekgewicht van de auto controleer je apart.
 */
export function rijbewijsVoorCombinatie(autoMaxMassa: number, aanhangerMaxMassa: number): RijbewijsUitkomst | null {
  const geldig = (n: number) => Number.isFinite(n) && n > 0;
  if (!geldig(autoMaxMassa) || !geldig(aanhangerMaxMassa)) return null;
  if (autoMaxMassa > 3500 || aanhangerMaxMassa > 3500) return null;
  const totaal = autoMaxMassa + aanhangerMaxMassa;
  const eigenKenteken = aanhangerMaxMassa > 750;
  let rijbewijs: Rijbewijs;
  if (aanhangerMaxMassa <= 750 || totaal <= 3500) rijbewijs = "B";
  else if (totaal <= 4250) rijbewijs = "B+ (code 96)";
  else rijbewijs = "BE";
  return { rijbewijs, totaal, eigenKenteken };
}

export interface AanhangerKostenInput {
  tentPrijs: number;
  dakdragersAuto: number;
  aanhangerPrijs: number;
  montageAanhanger: number;
  trailerPrijs: number;
  jaren: number;
  nachtenPerJaar: number;
}

export type Route = "auto" | "eigenAanhanger" | "trailer";

export const aanhangerVoorbeeld: AanhangerKostenInput = {
  tentPrijs: 2000,
  dakdragersAuto: 350,
  aanhangerPrijs: 3340,
  montageAanhanger: 268,
  trailerPrijs: 4388,
  jaren: 5,
  nachtenPerJaar: 20,
};

export function aanhangerKosten(input: AanhangerKostenInput) {
  const bedragen: (keyof AanhangerKostenInput)[] = ["tentPrijs", "dakdragersAuto", "aanhangerPrijs", "montageAanhanger", "trailerPrijs"];
  if (bedragen.some(key => !Number.isFinite(input[key]) || input[key] < 0)) return null;
  if (!Number.isFinite(input.jaren) || input.jaren < 1) return null;
  if (!Number.isFinite(input.nachtenPerJaar) || input.nachtenPerJaar < 1) return null;
  const nachten = input.jaren * input.nachtenPerJaar;
  const route = (aanschaf: number) => ({ aanschaf, perNacht: aanschaf / nachten });
  const routes = {
    auto: route(input.tentPrijs + input.dakdragersAuto),
    eigenAanhanger: route(input.tentPrijs + input.aanhangerPrijs + input.montageAanhanger),
    trailer: route(input.tentPrijs + input.trailerPrijs),
  };
  return {
    ...routes,
    nachten,
    meerkostenAanhanger: routes.eigenAanhanger.aanschaf - routes.auto.aanschaf,
    meerkostenTrailer: routes.trailer.aanschaf - routes.auto.aanschaf,
  };
}
