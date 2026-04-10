// ---------------------------------------------------------------------------
// Tool color palette — keep in sync with CSS vars in globals.css
// ---------------------------------------------------------------------------

export const TOOL_COLORS = {
  gmc: "#10b981",
  uploader: "#3b82f6",
  niche: "#8b5cf6",
  pythago: "#f59e0b",
  storespy: "#f43f5e",
} as const;

export type ToolId = keyof typeof TOOL_COLORS;

/**
 * Get a tool color with an alpha channel for backgrounds.
 *
 * @example toolColorWithAlpha("gmc", 0.08) → "rgba(16, 185, 129, 0.08)"
 */
export function toolColorWithAlpha(toolId: ToolId, alpha: number): string {
  const hex = TOOL_COLORS[toolId];
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
