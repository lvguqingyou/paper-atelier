/**
 * ui-shell frame: the whole-app skeleton registered into the built-in 'root'
 * slot (the web shell renders only 'root'). Owns the grid tracks, a shell
 * top bar with the brand and a New Session pill, and the child-slot render
 * decisions: the sidebar slot renders with the panel's live collapsed/width
 * state, and the session-aware occupants render in fixed column positions.
 * Pure component: everything arrives through the three framework shares —
 * zero cordis or framework imports, zero self-made hooks.
 */
import type { PropsLocale, PropsRenderSlots, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import { BrandWordmark, IconNewChatOutline16, IconPanelLeftOutline16, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { WorkspaceId } from '@deepseek-ai/dsh-client-runtime/client'
import type { createShellStore } from './store.ts'
import { SIDEBAR_COLLAPSED } from './geometry.ts'
import css from './MyAppFrame.module.css'

/** Registrant-private injected share (arrives via the register inject factory). */
export type MyAppFrameInjected = {
  /** Start a New Session: with a workspace, reuse-or-create its blank session and open it. */
  startSession: (workspaceId?: WorkspaceId) => void
}

/** Full composed props: runtime share + child-slot render share + store share. */
export type MyAppFrameProps =
  & PropsRuntime<'root'>
  & PropsRenderSlots<'sidebar' | 'conversation' | 'details' | 'shell.overlay'>
  & PropsStore<ReturnType<typeof createShellStore>>
  & MyAppFrameInjected & PropsLocale<'shell'>

/**
 * Render the shell frame. A custom top bar (brand + New Session) rides above
 * the same three columns the reference frame owned; the sidebar column gets
 * the live collapsed/width pair from the store preference.
 * @param props - composed slot props.
 * @returns the app frame element tree.
 */
export function MyAppFrame({
  useStore,
  actions,
  renderSlot,
  startSession,
  t,
}: MyAppFrameProps) {
  const panels = useStore(s => s)
  const sidebarCollapsed = panels.sidebar === 0

  return (
    <div className={css.frame} data-sidebar-collapsed={sidebarCollapsed || undefined}>
      {/* Shell top bar: brand + New Session pill + fold toggle. */}
      <header className={css.topbar}>
        <div className={css.brandBlock}>
          <button
            type="button"
            className={css.brandButton}
            aria-label={t('frame.new-session.label')}
            onClick={() => { startSession() }}
          >
            <BrandWordmark />
          </button>
          <Tooltip label={sidebarCollapsed ? t('toggle.open') : t('toggle.collapse')} delayMs={500}>
            <button
              type="button"
              className={css.iconButton}
              aria-label={sidebarCollapsed ? t('toggle.open') : t('toggle.collapse')}
              onClick={() => { actions.toggleSidebar() }}
            >
              <IconPanelLeftOutline16 />
            </button>
          </Tooltip>
        </div>
        <Tooltip label={t('frame.new-session.label')} delayMs={500}>
          <button
            type="button"
            className={css.newSession}
            aria-label={t('frame.new-session.label')}
            onClick={() => { startSession() }}
          >
            <IconNewChatOutline16 />
            <span>{t('frame.new-session')}</span>
          </button>
        </Tooltip>
      </header>

      {/* The three columns: sidebar | center | details. */}
      <main
        className={css.columns}
        style={{ gridTemplateColumns: `${sidebarCollapsed ? SIDEBAR_COLLAPSED : panels.sidebar}px minmax(0, 1fr) ${panels.details}px` }}
      >
        <div className={css.sidebarCol}>
          {renderSlot('sidebar', {
            collapsed: sidebarCollapsed,
            width: sidebarCollapsed ? SIDEBAR_COLLAPSED : panels.sidebar,
          })}
        </div>
        <div className={css.centerCol}>{renderSlot('conversation', {})}</div>
        <div className={css.detailsCol}>{renderSlot('details', {})}</div>
      </main>

      <div className={css.overlayLayer} data-shell-overlay>
        {renderSlot('shell.overlay', {})}
      </div>
    </div>
  )
}
