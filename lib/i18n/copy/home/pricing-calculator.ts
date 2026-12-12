import { type Locale, type CopyLocale, resolveCopyLocale, withFrenchUrlFallback } from '@/lib/i18n/config';
import { PRICING_USD } from '@/lib/pricing/plans';
import { PRICING_SAVINGS_PERCENT } from '@/lib/pricing/savings';

export type PricingPlanId = '1-month' | '3-months' | '1-year';

export type PricingPlan = {
  id: PricingPlanId;
  name: string;
  duration: string;
  price: number;
  period: string;
  discount?: number;
  popular?: boolean;
};

export type PricingCalculatorCopy = {
  toggle: {
    selectPlan: string;
    comparePlans: string;
  };
  popularBadge: string;
  summary: {
    title: string;
    planLabel: string;
    totalPriceLabel: string;
    discountLabel: string;
    totalSavingsLabel: string;
    averageMonthlyLabel: string;
    startWith: (planName: string) => string;
  };
  comparison: {
    headers: {
      plan: string;
      duration: string;
      totalPrice: string;
      pricePerMonth: string;
      savings: string;
      discount: string;
    };
    savingsPerMonth: string;
    noSavings: string;
    priceNote: string;
  };
  legal: {
    subscribePrefix: string;
    termsOfUse: string;
    and: string;
    privacyPolicy: string;
    autoRenewal: string;
  };
  plans: PricingPlan[];
};

const pricingCalculatorCopy: Record<CopyLocale, PricingCalculatorCopy> = {
  es: {
    toggle: {
      selectPlan: 'Seleccionar Plan',
      comparePlans: 'Comparar Planes',
    },
    popularBadge: 'Popular',
    summary: {
      title: 'Resumen del Plan Seleccionado',
      planLabel: 'Plan:',
      totalPriceLabel: 'Precio Total:',
      discountLabel: 'Descuento:',
      totalSavingsLabel: 'Ahorro Total:',
      averageMonthlyLabel: 'Precio Mensual Promedio:',
      startWith: (planName) => `Comenzar con ${planName}`,
    },
    comparison: {
      headers: {
        plan: 'Plan',
        duration: 'Duración',
        totalPrice: 'Precio Total',
        pricePerMonth: 'Precio/Mes',
        savings: 'Ahorro',
        discount: 'Descuento',
      },
      savingsPerMonth: '/mes',
      noSavings: '-',
      priceNote: 'Precios en dólares estadounidenses (USD). La suscripción se gestiona desde la App Store.',
    },
    legal: {
      subscribePrefix: 'Al suscribirte, aceptas nuestros',
      termsOfUse: 'Términos de Uso',
      and: 'y',
      privacyPolicy: 'Política de Privacidad',
      autoRenewal: 'Las suscripciones se renuevan automáticamente.',
    },
    plans: [
      { id: '1-month', name: '1 Mes', duration: '1 mes', price: PRICING_USD.month, period: 'Plan mensual' },
      {
        id: '3-months',
        name: '3 Meses',
        duration: '3 meses',
        price: PRICING_USD.threeMonths,
        period: 'Plan trimestral',
        discount: PRICING_SAVINGS_PERCENT.threeMonths,
        popular: true,
      },
      { id: '1-year', name: '1 Año', duration: '1 año', price: PRICING_USD.year, period: `Ahorra ${PRICING_SAVINGS_PERCENT.year}%`, discount: PRICING_SAVINGS_PERCENT.year },
    ],
  },
  en: {
    toggle: {
      selectPlan: 'Select Plan',
      comparePlans: 'Compare Plans',
    },
    popularBadge: 'Popular',
    summary: {
      title: 'Selected Plan Summary',
      planLabel: 'Plan:',
      totalPriceLabel: 'Total Price:',
      discountLabel: 'Discount:',
      totalSavingsLabel: 'Total Savings:',
      averageMonthlyLabel: 'Average Monthly Price:',
      startWith: (planName) => `Get started with ${planName}`,
    },
    comparison: {
      headers: {
        plan: 'Plan',
        duration: 'Duration',
        totalPrice: 'Total Price',
        pricePerMonth: 'Price/Month',
        savings: 'Savings',
        discount: 'Discount',
      },
      savingsPerMonth: '/month',
      noSavings: '-',
      priceNote: 'Prices in US dollars (USD). Subscriptions are managed through the App Store.',
    },
    legal: {
      subscribePrefix: 'By subscribing, you agree to our',
      termsOfUse: 'Terms of Use',
      and: 'and',
      privacyPolicy: 'Privacy Policy',
      autoRenewal: 'Subscriptions renew automatically.',
    },
    plans: [
      { id: '1-month', name: '1 Month', duration: '1 month', price: PRICING_USD.month, period: 'Monthly plan' },
      {
        id: '3-months',
        name: '3 Months',
        duration: '3 months',
        price: PRICING_USD.threeMonths,
        period: 'Quarterly plan',
        discount: PRICING_SAVINGS_PERCENT.threeMonths,
        popular: true,
      },
      { id: '1-year', name: '1 Year', duration: '1 year', price: PRICING_USD.year, period: `Save ${PRICING_SAVINGS_PERCENT.year}%`, discount: PRICING_SAVINGS_PERCENT.year },
    ],
  },
  pt: {
    toggle: {
      selectPlan: 'Escolher plano',
      comparePlans: 'Comparar planos',
    },
    popularBadge: 'Popular',
    summary: {
      title: 'Resumo do plano escolhido',
      planLabel: 'Plano:',
      totalPriceLabel: 'Preço total:',
      discountLabel: 'Desconto:',
      totalSavingsLabel: 'Economia total:',
      averageMonthlyLabel: 'Preço médio por mês:',
      startWith: (planName) => `Começar com ${planName}`,
    },
    comparison: {
      headers: {
        plan: 'Plano',
        duration: 'Duração',
        totalPrice: 'Preço total',
        pricePerMonth: 'Preço/mês',
        savings: 'Economia',
        discount: 'Desconto',
      },
      savingsPerMonth: '/ mês',
      noSavings: '-',
      priceNote: 'Preços em dólares americanos (USD). A assinatura é gerenciada pela App Store.',
    },
    legal: {
      subscribePrefix: 'Ao assinar, você aceita nossos',
      termsOfUse: 'Termos de Uso',
      and: 'e',
      privacyPolicy: 'Política de Privacidade',
      autoRenewal: 'As assinaturas se renovam automaticamente.',
    },
    plans: [
      { id: '1-month', name: '1 mês', duration: '1 mês', price: PRICING_USD.month, period: 'Plano mensal' },
      {
        id: '3-months',
        name: '3 meses',
        duration: '3 meses',
        price: PRICING_USD.threeMonths,
        period: 'Plano trimestral',
        discount: PRICING_SAVINGS_PERCENT.threeMonths,
        popular: true,
      },
      { id: '1-year', name: '1 ano', duration: '1 ano', price: PRICING_USD.year, period: `Economize ${PRICING_SAVINGS_PERCENT.year}%`, discount: PRICING_SAVINGS_PERCENT.year },
    ],
  },
};

export function getPricingCalculatorCopy(locale: Locale): PricingCalculatorCopy {
  return withFrenchUrlFallback(locale, pricingCalculatorCopy[resolveCopyLocale(locale)]);
}
