import type { TariffBlockDefinition } from '../types/billing';

interface FixedChargeBand {
  upperLimit: number;
  amount: number;
}

interface DomesticTariffConfig {
  id: string;
  name: string;
  effectiveFrom: string;
  baseBillingDays: number;
  lowConsumption: {
    maximumUnits: number;
    blocks: TariffBlockDefinition[];
    fixedCharges: FixedChargeBand[];
  };
  standardConsumption: {
    minimumUnits: number;
    maximumUnits: number;
    blocks: TariffBlockDefinition[];
    fixedCharges: FixedChargeBand[];
  };
  highConsumption: {
    minimumUnits: number;
    blocks: TariffBlockDefinition[];
    fixedCharge: number;
  };
}

export const DOMESTIC_TARIFF_2026_MAY: DomesticTariffConfig = {
  id: 'domestic-2026-05',
  name: 'Domestic Block Tariff',
  effectiveFrom: '2026-05-11',
  baseBillingDays: 30,
  lowConsumption: {
    maximumUnits: 60,
    blocks: [
      {
        id: 'low-0-30',
        label: '0 - 30 units',
        lowerLimit: 0,
        upperLimit: 30,
        rate: 5,
      },
      {
        id: 'low-31-60',
        label: '31 - 60 units',
        lowerLimit: 30,
        upperLimit: 60,
        rate: 9,
      },
    ],
    fixedCharges: [
      {
        upperLimit: 30,
        amount: 80,
      },
      {
        upperLimit: 60,
        amount: 210,
      },
    ],
  },
  standardConsumption: {
    minimumUnits: 60,
    maximumUnits: 180,
    blocks: [
      {
        id: 'standard-0-60',
        label: '0 - 60 units',
        lowerLimit: 0,
        upperLimit: 60,
        rate: 14,
      },
      {
        id: 'standard-61-90',
        label: '61 - 90 units',
        lowerLimit: 60,
        upperLimit: 90,
        rate: 20,
      },
      {
        id: 'standard-91-120',
        label: '91 - 120 units',
        lowerLimit: 90,
        upperLimit: 120,
        rate: 28,
      },
      {
        id: 'standard-121-180',
        label: '121 - 180 units',
        lowerLimit: 120,
        upperLimit: 180,
        rate: 44,
      },
    ],
    fixedCharges: [
      {
        upperLimit: 90,
        amount: 400,
      },
      {
        upperLimit: 120,
        amount: 1000,
      },
      {
        upperLimit: 180,
        amount: 1500,
      },
    ],
  },
  highConsumption: {
    minimumUnits: 180,
    blocks: [
      {
        id: 'high-0-180',
        label: '0 - 180 units',
        lowerLimit: 0,
        upperLimit: 180,
        rate: 32.5,
      },
      {
        id: 'high-above-180',
        label: 'Above 180 units',
        lowerLimit: 180,
        upperLimit: null,
        rate: 100,
      },
    ],
    fixedCharge: 2500,
  },
};
