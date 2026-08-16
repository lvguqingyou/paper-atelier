/**
 * The shell root entry's transient layout store: panel geometry as plain
 * widths in px (0 = closed). Module level exports the factory only — a
 * module-level handle would pin the store's identity in the module cache
 * (a de-facto singleton surviving plugin reloads). register() receives the
 * factory (exclusive use: the framework instantiates per entry), MyAppFrame
 * derives its PropsStore share from the return type, and the layout face
 * receives the bound actions through the registration's inject hook.
 */
import { defineStore, type EngineStoreHandle } from '@deepseek-ai/dsh-client-runtime/client'
import type { BoundActions } from '@deepseek-ai/dsh-client-ui-slots'
import { clampWidth, DETAILS_DEFAULT, DETAILS_MAX, DETAILS_MIN, SIDEBAR_DEFAULT, SIDEBAR_MAX, SIDEBAR_MIN } from './geometry.ts'

/**
 * Shell layout store state: panel width preferences in px (0 = closed).
 */
type ShellStoreState = { sidebar: number; details: number }

/**
 * Annotation twin of the actions literal below (the export needs a declared
 * return type); drift fails assignability at the defineStore call.
 */
type ShellStoreActionsDecl = {
  setSidebar: (draft: ShellStoreState, px: number) => void
  setDetails: (draft: ShellStoreState, px: number) => void
  toggleSidebar: (draft: ShellStoreState) => void
  openDetails: (draft: ShellStoreState) => void
  closeDetails: (draft: ShellStoreState) => void
}

/** The shell store's baked action set (framework-baked, draft params peeled). */
export type ShellStoreActions = BoundActions<ReturnType<typeof createShellStore>>

/**
 * Create the shell layout store handle. The preference IS the width, so
 * closing a panel forgets its drag width — reopening restores the contract
 * default. Actions are the complete write set: drag writes clamp into the
 * panel's contract range and never cross the open/closed line; open/close
 * transitions write 0 / the default explicitly.
 * @returns the store handle (spec + type + identity + factory in one).
 */
export function createShellStore(): EngineStoreHandle<ShellStoreState, ShellStoreActionsDecl> {
  return defineStore({
    init: (): ShellStoreState => ({ sidebar: SIDEBAR_DEFAULT, details: 0 }),
    actions: {
      setSidebar: (d, px: number) => { d.sidebar = clampWidth(px, SIDEBAR_MIN, SIDEBAR_MAX) },
      setDetails: (d, px: number) => { d.details = clampWidth(px, DETAILS_MIN, DETAILS_MAX) },
      toggleSidebar: (d) => { d.sidebar = d.sidebar === 0 ? SIDEBAR_DEFAULT : 0 },
      openDetails: (d) => { if (d.details === 0) d.details = DETAILS_DEFAULT },
      closeDetails: (d) => { d.details = 0 },
    },
  })
}
