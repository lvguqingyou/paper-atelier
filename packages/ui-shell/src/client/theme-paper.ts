/**
 * The Paper Atelier skin: the whole-app warm-paper palette of the ui-shell
 * rewrite. Applied as a token override layer through ctx.theme.overrideTokens,
 * it replaces every alias token the reference design platform defines
 * (design-platform.css), so the reference plugin surfaces (conversation
 * bubbles, menus, the sidebar shell) turn warm without any of their code
 * moving — the shell only owns the frame shape, the palette is this layer.
 *
 * Every token carries both palette modes; the composed snapshot picks the
 * value for the active color scheme, so the skin follows the OS/built-in
 * preference between 米纸 light and 深墨棕 dark automatically.
 */
import type { ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'

/** The override-layer source name (inspected as the layer's origin). */
export const PAPER_THEME_SOURCE = '@deepseek-ai/dsh-client-ui-shell'

/** Warm ink for light-mode text; warm ivory for dark-mode text. */
const INK = { light: '#26221B', dark: '#EFE9DC' }
/** Clay orange, the light-mode brand accent. */
const CLAY = { light: '#C2571F', dark: '#E8A33D' }

/**
 * Alias-token overrides: one `{ light, dark }` pair per token, mirroring the
 * key set of the reference design platform so no surface falls back to the
 * cold bluish palette. Paper-family tints: 米纸 base, 白纸 raised surfaces,
 * 旧纸 nested layers, 墨 ink, 琥珀/陶土 brand accents.
 */
export const PAPER_TOKENS: ThemeTokenOverrides = {
  // App surfaces: paper base, white paper raised, old-paper nested.
  '--dsw-alias-bg-base': { light: '#F5F0E6', dark: '#1C1A17' },
  '--dsw-alias-bg-layer-1': { light: '#FBF8F0', dark: '#26221D' },
  '--dsw-alias-bg-layer-2': { light: '#F1EADB', dark: '#2E2923' },
  '--dsw-alias-bg-layer-3': { light: '#E9E0CD', dark: '#37312A' },
  '--dsw-alias-bg-overlay': { light: '#FFFDF6', dark: '#3A342C' },
  '--dsw-alias-bg-module-platform': { light: '#F1EADB', dark: '#322C25' },
  '--dsw-alias-bg-multi-select': { light: '#F1EADB', dark: '#2E2923' },
  '--dsw-alias-bg-skeleton': { light: 'rgba(84, 62, 32, 0.05)', dark: 'rgba(255, 242, 222, 0.07)' },

  // Scrims: ink-tinted, warm.
  '--dsw-alias-bg-mask-1': { light: 'rgba(38, 34, 27, 0.30)', dark: 'rgba(0, 0, 0, 0.50)' },
  '--dsw-alias-bg-mask-2': { light: 'rgba(38, 34, 27, 0.12)', dark: 'rgba(0, 0, 0, 0.20)' },
  '--dsw-alias-bg-mask-3': { light: 'rgba(38, 34, 27, 0.50)', dark: 'rgba(0, 0, 0, 0.50)' },
  '--dsw-alias-bg-mask-photo': { light: 'rgba(28, 26, 23, 0.85)', dark: 'rgba(0, 0, 0, 0.85)' },
  '--dsw-alias-bg-mask-drop': { light: 'rgba(251, 248, 240, 0.70)', dark: 'rgba(46, 41, 29, 0.70)' },

  // Borders: warm sepia tints instead of bluish neutrals.
  '--dsw-alias-border-l1': { light: 'rgba(84, 62, 32, 0.10)', dark: 'rgba(255, 242, 222, 0.07)' },
  '--dsw-alias-border-l2': { light: 'rgba(84, 62, 32, 0.16)', dark: 'rgba(255, 242, 222, 0.12)' },
  '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(84, 62, 32, 0.10)', dark: 'rgba(255, 242, 222, 0.07)' },
  '--dsw-alias-border-l3': { light: 'rgba(84, 62, 32, 0.22)', dark: 'rgba(255, 242, 222, 0.18)' },
  '--dsw-alias-border-l4': { light: 'rgba(84, 62, 32, 0.30)', dark: 'rgba(255, 242, 222, 0.26)' },
  '--dsw-alias-border-inverted': { light: 'rgba(255, 255, 255, 0.00)', dark: 'rgba(255, 242, 222, 0.06)' },
  '--dsw-alias-border-inverted2': { light: 'rgba(255, 255, 255, 0.00)', dark: 'rgba(255, 242, 222, 0.08)' },

  // Brand: clay orange (light) / honey amber (dark).
  '--dsw-alias-brand-primary': CLAY,
  '--dsw-alias-brand-text': CLAY,
  '--dsw-alias-brand-primary-invert': { light: '#F5F0E6', dark: '#1C1A17' },
  '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#B04A17', dark: '#E8A33D' },

  // Labels: ink on paper / ivory on dark.
  '--dsw-alias-label-primary': INK,
  '--dsw-alias-label-secondary': { light: '#6B5E4B', dark: '#B9AA93' },
  '--dsw-alias-label-tertiary': { light: '#8A7A63', dark: '#97886F' },
  '--dsw-alias-label-caption': { light: '#A29178', dark: '#75695A' },
  '--dsw-alias-label-dimmed': { light: '#C9BCA2', dark: '#5A4F41' },
  '--dsw-alias-label-primary-inverted': { light: '#FFFFFF', dark: '#1C1A17' },
  '--dsw-alias-label-primary-foreground': { light: '#FFFFFF', dark: '#1C1A17' },
  '--dsw-alias-label-primary-bluish': { light: '#3A3226', dark: '#F0E8D8' },
  '--dsw-alias-label-primary-dimmed': { light: '#4A4033', dark: '#D8CFB8' },

  // Buttons: amber solids on the ink topbar, paper raised surfaces below.
  '--dsw-alias-button-primary-fill': CLAY,
  '--dsw-alias-button-primary-hover': { light: '#A84A17', dark: '#F0B55C' },
  '--dsw-alias-button-primary-dimmed': { light: '#F0E3C9', dark: '#4A4033' },
  '--dsw-alias-button-info-fill': CLAY,
  '--dsw-alias-button-info-hover': { light: '#A84A17', dark: '#F0B55C' },
  '--dsw-alias-button-elevated-fill': { light: '#FBF8F0', dark: '#2E2923' },
  '--dsw-alias-button-floating-fill': { light: '#FBF8F0', dark: '#2E2923' },
  '--dsw-alias-button-floating-hover': { light: '#F1EADB', dark: '#37312A' },
  '--dsw-alias-button-contrast-fill': { light: '#6B5E4B', dark: '#EFE9DC' },
  '--dsw-alias-button-ghost-active-fill': { light: '#F1EADB', dark: '#37312A' },
  '--dsw-alias-button-ghost-active-hover': { light: '#E9E0CD', dark: '#40382F' },
  '--dsw-alias-button-ghost-active-border': { light: '#8A7A63', dark: '#75695A' },
  '--dsw-alias-button-tool-bar-fill': { light: 'rgba(84, 62, 32, 0.45)', dark: 'rgba(239, 233, 220, 0.45)' },
  '--dsw-alias-button-tool-bar-hover': { light: 'rgba(84, 62, 32, 0.60)', dark: 'rgba(239, 233, 220, 0.60)' },
  '--dsw-alias-button-tool-bar-fill-invisible': { light: 'rgba(84, 62, 32, 0.28)', dark: 'rgba(239, 233, 220, 0.28)' },

  // Interactive hovers: warm amber washes instead of bluish ones.
  '--dsw-alias-interactive-bg-hover': { light: 'rgba(194, 87, 31, 0.06)', dark: 'rgba(232, 163, 61, 0.08)' },
  '--dsw-alias-interactive-bg-active': { light: 'rgba(194, 87, 31, 0.10)', dark: 'rgba(232, 163, 61, 0.14)' },
  '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(194, 87, 31, 0.14)', dark: 'rgba(232, 163, 61, 0.20)' },
  '--dsw-alias-interactive-bg-hover-solid': { light: '#F1EADB', dark: '#37312A' },
  '--dsw-alias-interactive-bg-hover-danger': { light: 'rgba(178, 59, 59, 0.06)', dark: 'rgba(224, 118, 106, 0.12)' },

  // Markdown surfaces: aged-paper code blocks and citations.
  '--dsw-alias-markdown-citation': { light: '#F1EADB', dark: '#37312A' },
  '--dsw-alias-markdown-code-block': { light: '#F1EADB', dark: '#231F1A' },
  '--dsw-alias-markdown-code-block-banner': { light: '#EDE4D0', dark: '#2A251F' },
  '--dsw-alias-markdown-code-segment-selected': { light: '#FFFDF6', dark: '#322C25' },
  '--dsw-alias-markdown-code-segment-unselected': { light: '#F5EFE0', dark: '#231F1A' },
  '--dsw-alias-markdown-inline-code': { light: '#F1EADB', dark: '#2E2923' },
  '--dsw-alias-markdown-placeholder': { light: '#F8F3E8', dark: '#26221D' },
  '--dsw-alias-markdown-tag': { light: '#F5EFE0', dark: '#2E2923' },

  // Scrollbars: sepia rails.
  '--dsw-alias-scrollbar-bg-l1': { light: '#E9E0CD', dark: '#3A342C' },
  '--dsw-alias-scrollbar-bg-l2': { light: '#E9E0CD', dark: '#37312A' },
  '--dsw-alias-scrollbar-hover-l1': { light: '#D9CDB2', dark: '#4A4033' },
  '--dsw-alias-scrollbar-hover-l2': { light: '#D9CDB2', dark: '#453C30' },

  // State colors: 草绿 / 暖红 / 琥珀, all in paper tone.
  '--dsw-alias-state-business-primary': CLAY,
  '--dsw-alias-state-business-tertiary': { light: '#F5E6CC', dark: '#4A4033' },
  '--dsw-alias-state-error-primary': { light: '#B23B3B', dark: '#E0766A' },
  '--dsw-alias-state-error-secondary': { light: '#C96A5A', dark: '#E0766A' },
  '--dsw-alias-state-success-primary': { light: '#3E7C4F', dark: '#7FB389' },
  '--dsw-alias-state-success-secondary': { light: '#5CA06D', dark: '#8FC09A' },
  '--dsw-alias-state-success-tertiary': { light: '#E2EFE4', dark: '#31463A' },
  '--dsw-alias-state-warn-label': { light: '#B57F2E', dark: '#D9A94E' },
  '--dsw-alias-state-warn-primary': { light: '#B57F2E', dark: '#D9A94E' },
  '--dsw-alias-state-warn-secondary': { light: '#C99438', dark: '#E3B964' },
  '--dsw-alias-state-warn-tertiary': { light: '#F7EDDA', dark: '#4A3E26' },

  // Toast / tooltip: ink blocks in light mode, ivory blocks in dark mode.
  '--dsw-alias-toast-bg': { light: '#4A4033', dark: '#E8DFC8' },
  '--dsw-alias-tooltip-bg': { light: '#3A342C', dark: '#F0E8D8' },

  // Specific surfaces: conversation bubbles, inputs, sidebar shell.
  '--dsw-specific-bubble': { light: '#F1E3C6', dark: '#3A3226' },
  '--dsw-specific-bubble-highlight': { light: '#E7D3A8', dark: '#4A3F2C' },
  '--dsw-specific-input-major': { light: '#FBF8F0', dark: '#2E2923' },
  '--dsw-specific-login-input': { light: '#F5EFE0', dark: '#26221D' },
  '--dsw-specific-menu': { light: '#E9E0CD', dark: '#37312A' },
  '--dsw-specific-selector': { light: '#F1EADB', dark: '#2E2923' },
  '--dsw-specific-tip': { light: '#F8F3E8', dark: '#26221D' },
  '--dsw-specific-sidebar-fill': { light: '#ECE3CF', dark: '#201D19' },
  '--dsw-specific-sidebar-nav-item-active': { light: '#E3D5B4', dark: '#37312A' },
  '--dsw-specific-sidebar-nav-item-active-accent': { light: '#F5E6CC', dark: '#4A4033' },
  '--dsw-specific-sidebar-nav-item-hover': { light: '#F1E8D6', dark: '#2E2923' },
}
