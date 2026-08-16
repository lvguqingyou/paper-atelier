/**
 * ShellLayoutController: the cross-plugin panel-action face behind ctx.layout.
 * Panel geometry lives in the shell root entry's store (store.ts). This is a
 * structural twin of ui-layout's LayoutController — the interface contract
 * (ILayout) is what ui-conversation and the sidebar shell inject, so the
 * implementation may differ freely as long as the three transitions agree.
 */
import type { ILayout } from '@deepseek-ai/dsh-client-ui-layout/client'
import type { ShellStoreActions } from './store.ts'

/** The cross-plugin layout face (ctx.layout): panel transitions only. */
export class ShellLayoutController implements ILayout {
  #panels: ShellStoreActions | undefined

  /**
   * Adopt the root entry's bound store actions. Called from the root
   * registration's inject hook (a sanctioned assembly side effect), so the
   * face is live from the entry's first render.
   * @param actions - bound actions of the entry's layout store instance.
   */
  attachPanels(actions: ShellStoreActions): void {
    this.#panels = actions
  }

  /** Toggle the sidebar panel (closed ⟷ contract default width). */
  toggleSidebar(): void {
    this.#require().toggleSidebar()
  }

  /** Open the details panel (no-op when already open). */
  openDetails(): void {
    this.#require().openDetails()
  }

  /** Close the details panel. */
  closeDetails(): void {
    this.#require().closeDetails()
  }

  #require(): ShellStoreActions {
    // Callers are UI gestures, which cannot fire before the root entry
    // rendered (the inject hook runs in its first render) — reaching this
    // unwired is a boot-order bug, not a race to tolerate.
    if (this.#panels === undefined) throw new Error('layout: panel actions not wired (root entry not mounted)')
    return this.#panels
  }
}
