/**
 * ui-shell, browser half: the personal rewrite of the whole app frame. One
 * register() call contributes MyAppFrame into the runtime's built-in 'root'
 * slot (displacing ui-layout, which the web-app patch disables) and, in the
 * same breath, re-declares the four child seats (declaration = exclusive
 * render authority), seats the shell layout store (panel geometry), and
 * re-provisions the ctx.layout panel-action face the reference registrants
 * inject. A second effect seats the theme presenter, which projects ctx.theme
 * snapshots onto document.body once ui-layout stops loading — the shell owns
 * the skeleton, the seats stay live.
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type { WorkspaceId } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import { MyAppFrame } from './MyAppFrame.tsx'
import { createShellStore, type ShellStoreActions } from './store.ts'
import { ShellLayoutController } from './controller.ts'
import { en, zh, type ShellKey } from './locales.ts'
import { ThemePresenter } from './theme-presenter.ts'
import { PAPER_THEME_SOURCE, PAPER_TOKENS } from './theme-paper.ts'

export type { MyAppFrameProps } from './MyAppFrame.tsx'
export type { ShellKey } from './locales.ts'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** ui-shell frame controls copy. */
    shell: ShellKey
  }
}

/** Dictionary namespace owned by this plugin (frame controls copy). */
const NS = 'shell'

/** Services required by the ui-shell plugin. */
export const inject = ['slots', 'workspaces', 'locale', 'theme']

/**
 * Client plugin body: provide ctx.layout, one register() call — MyAppFrame
 * into 'root' with the four child-slot declarations, the shell layout store
 * seat, and the inject hook that hands the store's bound actions to the
 * service — plus the theme presenter.
 * @param ctx - Client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-shell: dictionaries')

  // The Paper Atelier palette: one override layer replacing the reference
  // alias-token set (design-platform.css), so every plugin surface turns warm
  // while the shell only draws the frame. layer composition picks the value
  // for the active scheme, so the skin follows light/dark automatically.
  ctx.effect(() => ctx.theme.overrideTokens(PAPER_THEME_SOURCE, PAPER_TOKENS), 'ui-shell: paper palette')

  const layout = new ShellLayoutController()
  ctx.effect(() => {
    const disposeService = ctx.reflect.provide('layout', layout)
    const disposeRegistration = ctx.slots.register({
      name: 'root',
      locale: NS,
      // Re-declares the frame's seats so the reference registrants (the
      // conversation surface, the sidebar shell, and the details panel)
      // keep resolving once ui-layout stops loading.
      children: {
        'sidebar': { kind: 'single', scope: 'root' },
        'conversation': { kind: 'single', scope: 'session-maybe' },
        'details': { kind: 'single', scope: 'session' },
        'shell.overlay': { kind: 'list', scope: 'root' },
      },
      // Shell-owned transient store: panel geometry as plain widths in px,
      // instantiated per entry by the framework.
      store: createShellStore,
      // The hook's side effect connects the root store to ctx.layout and
      // hands the frame its own New Session callback.
      inject: (actions: ShellStoreActions) => {
        layout.attachPanels(actions)
        return {
          startSession: (workspaceId?: WorkspaceId) => { ctx.workspaces.startSession(workspaceId) },
        }
      },
    }, MyAppFrame)
    return () => {
      disposeRegistration()
      // provide()'s disposer settles asynchronously; teardown is synchronous fire-and-forget.
      void disposeService()
    }
  }, 'ui-shell: service + root registration')

  // Theme presentation: pure DOM writes from resolved snapshots — initial
  // state through the getter once, then event-driven only; no React path.
  // ui-layout owned this projection; the shell takes it over now that
  // ui-layout stops loading.
  ctx.effect(() => {
    const presenter = new ThemePresenter()
    presenter.apply(ctx.theme.getTheme())
    const off = ctx.on('theme/change', (snapshot) => { presenter.apply(snapshot) })
    return () => {
      off()
      presenter.dispose()
    }
  }, 'ui-shell: theme presenter')
}
