export type Theme = "night" | "clubhouse";

/**
 * Active theme, applied as `data-theme` on <html>. Defaults to "night";
 * override with `NEXT_PUBLIC_THEME`. The `theme/cream-apple` branch sets
 * "clubhouse" so its preview renders the cream variant.
 */
export const ACTIVE_THEME: Theme =
  (process.env.NEXT_PUBLIC_THEME as Theme) || "night";
