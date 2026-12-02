export interface TentKostenInput {
  purchasePrice: number;
  years: number;
  resaleValue: number;
  extraCosts: number;
}

export const tweedehandsVoorbeeld = {
  nieuw: { purchasePrice: 2000, years: 6, resaleValue: 800, extraCosts: 0 },
  tweedehands: { purchasePrice: 1100, years: 4, resaleValue: 300, extraCosts: 150 },
  nightsPerYear: 20,
};

export function tweedehandsDaktent(nieuw: TentKostenInput, tweedehands: TentKostenInput, nightsPerYear: number) {
  const valid = (tent: TentKostenInput) => Object.values(tent).every(value => Number.isFinite(value) && value >= 0) && tent.years >= 1;
  if (!valid(nieuw) || !valid(tweedehands) || !Number.isFinite(nightsPerYear) || nightsPerYear < 1) return null;
  const costs = (tent: TentKostenInput) => {
    const net = tent.purchasePrice + tent.extraCosts - tent.resaleValue;
    const perYear = net / tent.years;
    return { net, perYear, perNight: perYear / nightsPerYear };
  };
  const newCosts = costs(nieuw);
  const usedCosts = costs(tweedehands);
  const difference = usedCosts.perNight - newCosts.perNight;
  return {
    nieuw: newCosts,
    tweedehands: usedCosts,
    difference: Math.abs(difference),
    cheaper: difference === 0 ? null : difference > 0 ? "nieuw" as const : "tweedehands" as const,
  };
}