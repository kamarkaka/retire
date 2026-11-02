import type { ScenarioConfig } from './types';
export function scenarioSummary(s: ScenarioConfig) {
  const financialUsd = s.accounts.reduce((n, a) => n + a.balance, 0),
    propertyEquity = s.properties.reduce(
      (n, p) => n + p.value - p.mortgage_balance,
      0,
    );
  return {
    financial_usd: financialUsd,
    property_equity_usd: propertyEquity,
    budget: s.budget.annual,
    health: s.budget.included_health,
    currency: (s.people.domicile === 'US' ? 'USD' : 'CNY') as 'USD' | 'CNY',
    start_ages: {
      A: s.simulation.start_year - s.people.A.birth_year,
      B: s.people.B ? s.simulation.start_year - s.people.B.birth_year : -1,
    },
  };
}
