// Shared image utilities and fallback constants

export const BRAND_FALLBACK_IMAGE = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="none"><rect width="800" height="600" fill="%23F3F1EC"/><path d="M400 240C344.771 240 300 284.771 300 340H500C500 284.771 455.228 240 400 240Z" fill="%23D9C5A0"/><path d="M280 340H520V355H280V340Z" fill="%23D9C5A0"/><path d="M390 220H410V240H390V220Z" fill="%23D9C5A0"/></svg>`;

export function getOptimizedImageUrl(url: string, width: number = 800, quality: number = 80): string {
  if (!url) return BRAND_FALLBACK_IMAGE;
  return url;
}
