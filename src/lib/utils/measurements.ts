import type { MeasurementSystem, RecipeIngredient } from '@/src/types/editorial';

const VULGAR_FRACTIONS: Array<{ decimal: number; symbol: string }> = [
  { decimal: 0.125, symbol: '⅛' },
  { decimal: 0.25, symbol: '¼' },
  { decimal: 0.333, symbol: '⅓' },
  { decimal: 0.375, symbol: '⅜' },
  { decimal: 0.5, symbol: '½' },
  { decimal: 0.625, symbol: '⅝' },
  { decimal: 0.667, symbol: '⅔' },
  { decimal: 0.75, symbol: '¾' },
  { decimal: 0.875, symbol: '⅞' },
];

export function formatQuantity(value: number | null, system: MeasurementSystem): string {
  if (value === null || Number.isNaN(value)) {
    return '';
  }

  if (system === 'metric') {
    if (value >= 10) {
      return String(Math.round(value));
    }
    const rounded = Math.round(value * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
  }

  // Imperial formatting with clean culinary fractions
  const whole = Math.floor(value);
  const remainder = value - whole;

  if (remainder < 0.06) {
    return whole > 0 ? String(whole) : formatSmallDecimal(value);
  }
  if (remainder > 0.94) {
    return String(whole + 1);
  }

  let closest = VULGAR_FRACTIONS[0];
  let minDiff = Math.abs(remainder - closest.decimal);

  for (const frac of VULGAR_FRACTIONS) {
    const diff = Math.abs(remainder - frac.decimal);
    if (diff < minDiff) {
      minDiff = diff;
      closest = frac;
    }
  }

  if (minDiff <= 0.08) {
    return whole > 0 ? `${whole} ${closest.symbol}` : closest.symbol;
  }

  const fallback = Math.round(value * 10) / 10;
  return Number.isInteger(fallback) ? String(fallback) : fallback.toFixed(1);
}

function formatSmallDecimal(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return rounded <= 0 ? '' : String(rounded);
}

export function scaleIngredient(
  ingredient: RecipeIngredient,
  baseServings: number,
  targetServings: number,
  system: MeasurementSystem,
): {
  quantityText: string;
  unitText: string;
  scaledNumeric: number | null;
  note?: string;
} {
  const ratio = baseServings > 0 ? targetServings / baseServings : 1;

  // For context-dependent / non-convertible items (e.g. cardamom pods, bunches),
  // scale discrete counts cleanly without forcing fake weight/volume conversion.
  const useImperial = ingredient.convertible ? system === 'imperial' : false;
  const rawQuantity = useImperial ? ingredient.imperialQuantity : ingredient.metricQuantity;
  const unitText = useImperial ? ingredient.imperialUnit : ingredient.metricUnit;

  if (rawQuantity === null) {
    return {
      quantityText: '',
      unitText,
      scaledNumeric: null,
      note: ingredient.conversionNote,
    };
  }

  const scaled = rawQuantity * ratio;
  const formatted = formatQuantity(scaled, ingredient.convertible ? system : 'imperial');

  return {
    quantityText: formatted,
    unitText,
    scaledNumeric: Math.round(scaled * 100) / 100,
    note: ingredient.conversionNote,
  };
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs} hr` : `${hrs} hr ${mins} min`;
}
