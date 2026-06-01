import { getRestaurantProfile } from "../restaurant/profile.js";

export function formatCurrency(amount: number): string {
  const { currency } = getRestaurantProfile();
  const locale = currency === "PEN" ? "es-PE" : "es-CO";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "PEN" ? 2 : 0,
  }).format(amount);
}

export function normalizeText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function parseAmount(text: string): number | null {
  const cleaned = text.trim().replace(/[^\d.,]/g, "").replace(",", ".");
  if (!cleaned) return null;

  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0) return null;

  return Math.round(value * 100) / 100;
}

const SPANISH_NUMBER_WORDS: Record<string, number> = {
  uno: 1,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  seis: 6,
  siete: 7,
  ocho: 8,
  nueve: 9,
  diez: 10,
};

export function parseChoice(text: string, max: number): number | null {
  const normalized = normalizeText(text);
  const digitMatch = normalized.match(/^(\d+)/);
  if (digitMatch) {
    const value = Number(digitMatch[1]);
    if (value >= 1 && value <= max) {
      return value;
    }
  }

  const wordMatch = normalized.match(/^(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\b/);
  if (wordMatch) {
    const value = SPANISH_NUMBER_WORDS[wordMatch[1]];
    if (value && value <= max) {
      return value;
    }
  }

  return null;
}
