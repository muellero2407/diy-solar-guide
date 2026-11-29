import { SOLARHANDEL_SETS } from '../data/guideContent';

export type Orientation = 'sued' | 'so_sw' | 'ost_west' | 'fassade';
export type ShadingLevel = 'keine' | 'leicht' | 'mittel';
export type MountLocation = 'balkon' | 'flachdach' | 'garten' | 'fassade';
export type HousingType = 'miete' | 'eigentum';
export type PriorityType = 'leichtgewicht' | 'maximalertrag' | 'budget';
export type BatteryOption = 0 | 5 | 10;

export interface YieldCalculationInput {
  moduleWp?: number;
  orientation?: Orientation;
  tilt?: number;
  shading?: ShadingLevel;
  batteryKwh?: BatteryOption;
  annualConsumptionKwh?: number;
  electricityPrice?: number;
}

export function calculateSolarYield(input: YieldCalculationInput) {
  const moduleWp = Number(input.moduleWp ?? 970);
  const orientation: Orientation = input.orientation ?? 'sued';
  const tilt = Number(input.tilt ?? 20);
  const shading: ShadingLevel = input.shading ?? 'keine';
  const batteryKwh: BatteryOption =
    input.batteryKwh === 5 || input.batteryKwh === 10 ? input.batteryKwh : 0;
  const annualConsumptionKwh = Number(input.annualConsumptionKwh ?? 3200);
  const electricityPrice = Number(input.electricityPrice ?? 0.34);

  const baseKwhPerKwp = 1020;
  const orientationFactor: Record<Orientation, number> = {
    sued: 1.0,
    so_sw: 0.94,
    ost_west: 0.83,
    fassade: 0.7,
  };

  const tiltFactor =
    orientation === 'fassade'
      ? 1.0
      : tilt === 30
        ? 1.0
        : tilt === 20
          ? 0.96
          : tilt === 15
            ? 0.93
            : tilt === 45
              ? 0.97
              : 0.72;

  const shadingFactor: Record<ShadingLevel, number> = {
    keine: 1.0,
    leicht: 0.85,
    mittel: 0.65,
  };

  const ratio = moduleWp / 800;
  const baseClipping =
    ratio <= 1.25
      ? 0.98
      : orientation === 'ost_west'
        ? 0.93
        : Math.max(0.76, 1 - (ratio - 1.25) * 0.14);
  const clippingFactor =
    batteryKwh > 0 && ratio > 1.25 ? Math.min(0.97, baseClipping + 0.1) : baseClipping;

  const grossYieldKwh = Math.round(
    (moduleWp / 1000) *
      baseKwhPerKwp *
      (orientationFactor[orientation] ?? 1.0) *
      tiltFactor *
      (shadingFactor[shading] ?? 1.0) *
      clippingFactor
  );

  const safeConsumption = Math.max(400, annualConsumptionKwh || 0);
  const orientationBonus = orientation === 'ost_west' ? 0.07 : 0;
  const directShare = Math.min(
    0.86,
    Math.max(
      0.32,
      0.35 + (safeConsumption / Math.max(grossYieldKwh * 4.5, 1)) * 0.45 + orientationBonus
    )
  );

  const effectiveShare =
    batteryKwh === 0
      ? directShare
      : batteryKwh === 5
        ? Math.min(0.9, Math.max(directShare, 0.83))
        : Math.min(0.95, Math.max(directShare, 0.9));

  const storedFraction = Math.max(0, effectiveShare - directShare);
  const usableBeforeCap = Math.round(grossYieldKwh * (directShare + storedFraction * 0.93));
  const usableKwh = Math.min(safeConsumption, usableBeforeCap);
  const effectiveSelfSharePct =
    grossYieldKwh > 0 ? Math.min(100, Math.round((usableKwh / grossYieldKwh) * 100)) : 0;
  const coveragePct =
    safeConsumption > 0 ? Math.min(100, Math.round((usableKwh / safeConsumption) * 100)) : 0;

  const annualSavingsEur = Math.round(usableKwh * electricityPrice);
  const baseSetCost =
    moduleWp <= 485 ? 249 : moduleWp <= 970 ? 349 : moduleWp <= 1455 ? 479 : 599;
  const batteryCost = batteryKwh === 5 ? 1150 : batteryKwh === 10 ? 1990 : 0;
  const estSetCost = baseSetCost + batteryCost;
  const paybackYears = annualSavingsEur > 0 ? Number((estSetCost / annualSavingsEur).toFixed(1)) : 0;
  const co2SavedKg = Math.round(grossYieldKwh * 0.38);

  return {
    moduleWp,
    inverterLimitW: 800,
    orientation,
    tilt,
    shading,
    batteryKwh,
    annualConsumptionKwh: safeConsumption,
    electricityPriceEur: electricityPrice,
    grossYieldKwh,
    usableKwh,
    effectiveSelfSharePct,
    coveragePct,
    annualSavingsEur,
    estimatedInvestmentEur: estSetCost,
    paybackYears,
    co2SavedKg,
  };
}

export function recommendSolarSet(input: {
  location?: MountLocation;
  housing?: HousingType;
  priority?: PriorityType;
}) {
  const location: MountLocation = input.location ?? 'balkon';
  const housing: HousingType = input.housing ?? 'miete';
  const priority: PriorityType = input.priority ?? 'maximalertrag';

  const ranked = [...SOLARHANDEL_SETS]
    .map((set) => {
      let score = 0;
      if (set.scenarios.location.includes(location)) score += 3;
      if (set.scenarios.housing.includes(housing)) score += 1;
      if (set.scenarios.priority.includes(priority)) score += 3;
      if (housing === 'miete' && priority === 'leichtgewicht' && set.weightPerModuleKg < 10) {
        score += 4;
      }
      return { ...set, matchScore: score };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  return {
    recommended: ranked[0],
    alternatives: ranked.slice(1),
  };
}

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool: (tool: WebMcpToolDefinition) => void;
  };
}

let webMcpRegistered = false;

export function registerWebMcpTools() {
  if (webMcpRegistered || typeof navigator === 'undefined') {
    return;
  }

  const nav = navigator as NavigatorWithModelContext;
  if (!nav.modelContext || typeof nav.modelContext.registerTool !== 'function') {
    return;
  }

  webMcpRegistered = true;

  nav.modelContext.registerTool({
    name: 'calculate_balkonkraftwerk_yield',
    description:
      'Berechnet Jahresertrag (kWh), Eigenverbrauch, prozentuale Verbrauchsdeckung, jährliche Ersparnis (EUR) und Amortisation für ein Balkonkraftwerk (800 W Wechselrichter, 485-W-Schritte oder 2000 Wp, optional 5/10 kWh Batterie).',
    inputSchema: {
      type: 'object',
      properties: {
        moduleWp: {
          type: 'number',
          description: 'Modulleistung in Wp (485, 970, 1455, 1940 oder 2000)',
        },
        orientation: {
          type: 'string',
          enum: ['sued', 'so_sw', 'ost_west', 'fassade'],
          description: 'Ausrichtung der Solarmodule',
        },
        tilt: {
          type: 'number',
          enum: [15, 20, 30, 45, 90],
          description: 'Neigungswinkel in Grad',
        },
        shading: {
          type: 'string',
          enum: ['keine', 'leicht', 'mittel'],
          description: 'Verschattungsgrad',
        },
        batteryKwh: {
          type: 'number',
          enum: [0, 5, 10],
          description: 'Optionale Batteriespeicherkapazität in kWh',
        },
        annualConsumptionKwh: {
          type: 'number',
          description: 'Jährlicher Stromverbrauch des Haushalts in kWh',
        },
        electricityPrice: {
          type: 'number',
          description: 'Strompreis in EUR pro kWh',
        },
      },
      required: ['moduleWp'],
    },
    execute: async (args) => {
      const result = calculateSolarYield(args as YieldCalculationInput);
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        structuredContent: result,
      };
    },
  });

  nav.modelContext.registerTool({
    name: 'recommend_balkonkraftwerk_set',
    description:
      'Empfiehlt ein passendes Balkonkraftwerk-Komplettset basierend auf Montageort, Wohnsituation und Priorität.',
    inputSchema: {
      type: 'object',
      properties: {
        location: {
          type: 'string',
          enum: ['balkon', 'flachdach', 'garten', 'fassade'],
        },
        housing: {
          type: 'string',
          enum: ['miete', 'eigentum'],
        },
        priority: {
          type: 'string',
          enum: ['leichtgewicht', 'maximalertrag', 'budget'],
        },
      },
      required: ['location', 'housing', 'priority'],
    },
    execute: async (args) => {
      const result = recommendSolarSet(args as Parameters<typeof recommendSolarSet>[0]);
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        structuredContent: result,
      };
    },
  });
}
