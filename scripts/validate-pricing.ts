import type { Locale } from '../lib/i18n/config';
import { getPricingCalculatorCopy } from '../lib/i18n/copy/home';
import { getHomeLandingFinalCopy } from '../lib/i18n/copy/home/landing-final';
import {
  calculateMonthlySavings,
  calculateTotalSavings,
  monthlyEquivalentPrice,
  planMonths,
} from '../lib/pricing/savings';
import { PRICING_USD } from '../lib/pricing/plans';

const LOCALES: readonly Locale[] = ['es', 'en', 'pt'];

const APP_STORE_US_USD = { month: 5.99, threeMonths: 14.99, year: 49.99 } as const;

function assertPricingInvariants(): string[] {
  const errors: string[] = [];

  if (PRICING_USD.month <= 0) {
    errors.push('[pricing] monthly base price must be > 0');
  }

  if (JSON.stringify(PRICING_USD) !== JSON.stringify(APP_STORE_US_USD)) {
    errors.push(
      `[pricing] PRICING_USD (${JSON.stringify(PRICING_USD)}) must match App Store US (${JSON.stringify(APP_STORE_US_USD)}) (three plans only)`
    );
  }

  for (const locale of LOCALES) {
    const copy = getPricingCalculatorCopy(locale);
    const tag = `[${locale}]`;
    const monthly = copy.plans.find((p) => p.id === '1-month');

    if (!monthly) {
      errors.push(`${tag} missing 1-month plan`);
      continue;
    }

    if (monthly.price !== PRICING_USD.month) {
      errors.push(
        `${tag} 1-month price (${monthly.price}) must match PRICING_USD.month (${PRICING_USD.month})`
      );
    }

    if (copy.plans.length !== 3) {
      errors.push(`${tag} calculator must have 3 plans (1 month, 3 months, 1 year)`);
    }

    for (const plan of copy.plans) {
      if (plan.price <= 0) {
        errors.push(`${tag} plan ${plan.id} price must be > 0`);
      }

      if (plan.discount && calculateTotalSavings(plan) === null) {
        errors.push(
          `${tag} plan ${plan.id} claims ${plan.discount}% discount but total savings is not positive`
        );
      }

      if (!plan.discount && calculateTotalSavings(plan) !== null) {
        errors.push(`${tag} plan ${plan.id} has savings without discount flag`);
      }

      const months = planMonths(plan.id);
      const equivalent = monthlyEquivalentPrice(plan);
      if (equivalent <= 0 || !Number.isFinite(equivalent)) {
        errors.push(`${tag} plan ${plan.id} invalid monthly equivalent`);
      }

      if (plan.discount && equivalent >= monthly.price) {
        errors.push(
          `${tag} plan ${plan.id} claims discount but monthly equivalent (${equivalent}) is not below monthly plan (${monthly.price})`
        );
      }

      const monthlySavings = calculateMonthlySavings(plan);
      if (plan.discount && monthlySavings === null) {
        errors.push(`${tag} plan ${plan.id} discount label requires positive monthly savings`);
      }
    }

    if (copy.comparison.priceNote.toLowerCase().includes('clp')) {
      errors.push(`${tag} priceNote must not reference CLP (USD-only pricing)`);
    }

    const home = getHomeLandingFinalCopy(locale);
    const homePrices = home.pricing.cards.map((c) => c.price);
    const expected = [
      `$${PRICING_USD.month.toFixed(2)}`,
      `$${PRICING_USD.threeMonths.toFixed(2)}`,
      `$${PRICING_USD.year.toFixed(2)}`,
    ];
    for (let i = 0; i < expected.length; i++) {
      if (!homePrices[i]?.includes(expected[i].replace('$', ''))) {
        errors.push(
          `${tag} home pricing card ${i} (${homePrices[i]}) must match ${expected[i]}`
        );
      }
    }
  }

  return errors;
}

const errors = assertPricingInvariants();

if (errors.length > 0) {
  console.error('FAIL: invariantes de pricing:');
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

console.log('OK: invariantes de pricing (es + en + pt).');
