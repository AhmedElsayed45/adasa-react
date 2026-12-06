import type { CategoryName } from "./types";
import type { IconName } from "./components/Icon";

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function normalizeText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي");
}

export const categoryIcons: Record<CategoryName, IconName> = {
  إضاءة: "sun",
  بورتريه: "person",
  "مناظر طبيعية": "mountain",
  تقنيات: "settings",
  معدات: "sun",
};
