import { describe, expect, it } from "vitest";
import { aanhangerKosten, aanhangerVoorbeeld as voorbeeld, rijbewijsVoorCombinatie } from "./daktentAanhanger";

describe("rijbewijs voor auto met daktentaanhanger", () => {
  it("aanhanger tot en met 750 kg mag altijd met B, zonder eigen kenteken", () => {
    expect(rijbewijsVoorCombinatie(3000, 750)).toEqual({ rijbewijs: "B", totaal: 3750, eigenKenteken: false });
  });
  it("zwaardere aanhanger mag met B als het totaal niet boven 3500 kg komt", () => {
    expect(rijbewijsVoorCombinatie(1600, 1000)).toEqual({ rijbewijs: "B", totaal: 2600, eigenKenteken: true });
    expect(rijbewijsVoorCombinatie(2500, 1000)?.rijbewijs).toBe("B");
  });
  it("tot en met 4250 kg samen is B+ (code 96) nodig", () => {
    expect(rijbewijsVoorCombinatie(2600, 1000)?.rijbewijs).toBe("B+ (code 96)");
    expect(rijbewijsVoorCombinatie(3250, 1000)?.rijbewijs).toBe("B+ (code 96)");
  });
  it("boven 4250 kg samen is BE nodig", () => {
    expect(rijbewijsVoorCombinatie(3300, 1000)?.rijbewijs).toBe("BE");
  });
  it("weigert ongeldige of te zware invoer", () => {
    for (const [auto, aanhanger] of [[0, 750], [1500, 0], [NaN, 750], [1500, -1], [3600, 750], [1500, 3600]]) {
      expect(rijbewijsVoorCombinatie(auto, aanhanger)).toBeNull();
    }
  });
});

describe("kosten van de drie routes", () => {
  it("rekent het voorbeeld uit", () => {
    const r = aanhangerKosten(voorbeeld)!;
    expect(r.nachten).toBe(100);
    expect(r.auto).toEqual({ aanschaf: 2350, perNacht: 23.5 });
    expect(r.eigenAanhanger).toEqual({ aanschaf: 5608, perNacht: 56.08 });
    expect(r.trailer).toEqual({ aanschaf: 6388, perNacht: 63.88 });
    expect(r.meerkostenAanhanger).toBe(3258);
    expect(r.meerkostenTrailer).toBe(4038);
  });
  it("met een aanhanger die je al hebt tellen alleen de dragers en steunpoten", () => {
    const r = aanhangerKosten({ ...voorbeeld, aanhangerPrijs: 0 })!;
    expect(r.eigenAanhanger.aanschaf).toBe(2268);
    expect(r.meerkostenAanhanger).toBe(-82);
  });
  it("weigert negatieve bedragen, minder dan 1 jaar of 1 nacht en lege invoer", () => {
    expect(aanhangerKosten({ ...voorbeeld, tentPrijs: -1 })).toBeNull();
    expect(aanhangerKosten({ ...voorbeeld, jaren: 0.5 })).toBeNull();
    expect(aanhangerKosten({ ...voorbeeld, nachtenPerJaar: 0 })).toBeNull();
    expect(aanhangerKosten({ ...voorbeeld, trailerPrijs: NaN })).toBeNull();
  });
});
