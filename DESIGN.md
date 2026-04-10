# DropScope — Liquid Void Design System

## Philosophy
Living ambient darkness. Near-void backgrounds with breathing gradient blobs. Glassmorphic floating cards with tool-colored atmospheric lighting that shifts per section.

## Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#020203` | Near-void page base |
| `--foreground` | `#ededf0` | Primary text |
| `--card` | `rgba(255,255,255,0.03)` | Glassmorphic surface |
| `--border` | `rgba(255,255,255,0.06)` | Subtle borders |
| `--primary` | `#5E6AD2` | Primary accent (indigo) |
| `--muted-foreground` | `#707078` | Secondary/caption text |
| `--destructive` | `#ef4444` | Error states |

## Tool Colors

| Tool | Color | Tint (8%) | Glow (15%) |
|------|-------|-----------|------------|
| GMC Scout | `#10b981` | `rgba(16,185,129,0.08)` | `rgba(16,185,129,0.15)` |
| Uploader | `#3b82f6` | `rgba(59,130,246,0.08)` | `rgba(59,130,246,0.15)` |
| NicheScout | `#8b5cf6` | `rgba(139,92,246,0.08)` | `rgba(139,92,246,0.15)` |
| Pythago | `#f59e0b` | `rgba(245,158,11,0.08)` | `rgba(245,158,11,0.15)` |
| Store Spy | `#f43f5e` | `rgba(244,63,94,0.08)` | `rgba(244,63,94,0.15)` |

## Typography

- Display: 36px, Inter 700, -0.03em, 1.0 line-height
- Heading: 28px, Inter 700, -0.03em, 1.0 line-height
- Subhead: 20px, Inter 600, -0.02em, 1.1 line-height
- Body: 15px, Inter 400, +0.15px tracking, 1.6 line-height
- Caption: 13px, Inter 500, +0.1px tracking
- Label: 11px, Inter 500, +0.5px tracking, uppercase
- Data: font-variant-numeric: tabular-nums
- Primary text: #ededf0
- Secondary text: #707078

## Spacing
4px, 8px, 12px, 16px, 24px, 32px, 48px

## Border Radius
- --radius: 12px (base)
- Small: 8px, Medium: 12px, Large: 16px, XL: 20px

## Depth System
- Card: backdrop-filter blur(16px), bg rgba(255,255,255,0.03), border rgba(255,255,255,0.06)
- Depth ring: inset 0 1px 0 rgba(255,255,255,0.04), 0 0 0 1px rgba(255,255,255,0.03)
- Hover glow: 0 0 24px var(--tool-glow), 0 8px 32px rgba(0,0,0,0.3)

## Animation
- Background blobs: 2-3 radial gradients at 4-6% opacity, 25-35s alternate cycles
- Easing: cubic-bezier(0.16, 1, 0.3, 1)
- Hover: 250ms, translateY(-2px) + tool-colored glow
- Shimmer: slow sweep rgba(255,255,255,0.02)
- Pulse: 2s breathing dots

## Layout
- Sidebar: 260px, glassmorphic, backdrop-filter blur(20px)
- Top bar: 56px, glassmorphic, sticky
- Content: fills remaining width, 32px padding
- Use data-tool="name" attribute for per-section theming
