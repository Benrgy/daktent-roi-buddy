import { describe, expect, it } from "vitest";
import { tweedehandsDaktent, tweedehandsVoorbeeld as defaults, type TentKostenInput } from "./tweedehandsDaktent";

describe("nieuw tegenover tweedehands", () => {
  it("berekent nieuw: 1200 netto, 200 per jaar en 10 per nacht", () => {
    expect(tweedehandsDaktent(defaults.nieuw, defaults.tweedehands, 20)?.nieuw).toEqual({ net: 1200, perYear: 200, perNight: 10 });
  });
  it("berekent tweedehands: 950 netto, 237,50 per jaar en afgerond 11,88 per nacht", () => {
    const result = tweedehandsDaktent(defaults.nieuw, defaults.tweedehands, 20);
    expect(result?.tweedehands.net).toBe(950);
    expect(result?.tweedehands.perYear).toBe(237.5);
    expect(result?.tweedehands.perNight.toFixed(2)).toBe("11.88");
  });
  it("geeft nieuw als winnaar met afgerond 1,88 euro verschil", () => {
    const result = tweedehandsDaktent(defaults.nieuw, defaults.tweedehands, 20);
    expect(result?.cheaper).toBe("nieuw");
    expect(result?.difference.toFixed(2)).toBe("1.88");
  });
  it("herkent een gelijke prijs per nacht", () => {
    expect(tweedehandsDaktent(defaults.nieuw, defaults.nieuw, 20)).toMatchObject({ cheaper: null, difference: 0 });
  });
  it("herkent tweedehands als goedkoper bij eigen invoer", () => {
    expect(tweedehandsDaktent(defaults.nieuw, { ...defaults.tweedehands, purchasePrice: 500 }, 20)).toMatchObject({ cheaper: "tweedehands", difference: 5.625 });
  });
  it.each(["purchasePrice", "resaleValue", "extraCosts"] as const)("weigert negatieve %s in beide kolommen", key => {
    expect(tweedehandsDaktent({ ...defaults.nieuw, [key]: -1 }, defaults.tweedehands, 20)).toBeNull();
    expect(tweedehandsDaktent(defaults.nieuw, { ...defaults.tweedehands, [key]: -1 }, 20)).toBeNull();
  });
  it("vereist minstens 1 gebruiksjaar in beide kolommen", () => {
    for (const years of [0, 0.5, -1]) {
      expect(tweedehandsDaktent({ ...defaults.nieuw, years }, defaults.tweedehands, 20)).toBeNull();
      expect(tweedehandsDaktent(defaults.nieuw, { ...defaults.tweedehands, years }, 20)).toBeNull();
    }
    expect(tweedehandsDaktent({ ...defaults.nieuw, years: 1 }, { ...defaults.tweedehands, years: 1 }, 20)).not.toBeNull();
  });
  it("vereist minstens 1 nacht per jaar", () => {
    for (const nights of [0, 0.5, -1]) expect(tweedehandsDaktent(defaults.nieuw, defaults.tweedehands, nights)).toBeNull();
    expect(tweedehandsDaktent(defaults.nieuw, defaults.tweedehands, 1)).not.toBeNull();
  });
  it("weigert lege of niet-eindige invoer", () => {
    for (const invalid of [NaN, Infinity]) {
      for (const key of Object.keys(defaults.nieuw) as (keyof TentKostenInput)[]) {
        expect(tweedehandsDaktent({ ...defaults.nieuw, [key]: invalid }, defaults.tweedehands, 20)).toBeNull();
        expect(tweedehandsDaktent(defaults.nieuw, { ...defaults.tweedehands, [key]: invalid }, 20)).toBeNull();
      }
      expect(tweedehandsDaktent(defaults.nieuw, defaults.tweedehands, invalid)).toBeNull();
    }
  });
});