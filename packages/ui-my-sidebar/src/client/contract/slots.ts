/**
 * My-sidebar slot contract: the registrant-side props composition for the
 * layout-owned `sidebar` slot. This rewrite re-declares the same child seats
 * the reference shell owns (`sidebar.workspaces` / `sidebar.settings` /
 * `sidebar.footer.action`) so their registrants (ui-workspace, ui-settings,
 * footer actions) keep resolving once the reference shell stops loading.
 */
import type { PropsRenderSlots, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
// Type-only: pulls ui-layout's SlotMap merge (the 'sidebar' entry) into every
// program that sees this contract, so PropsRuntime<'sidebar'> resolves.
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
// Type-only: reuses the reference shell's child-seat declarations
// (sidebar.workspaces etc.), keeping ui-workspace / ui-settings type-safe
// against the same owner shares they already import.
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'

/**
 * Registrant-private injected share (arrives via the register inject
 * factory). The New Session start and the collapse toggle live on the
 * ui-shell topbar, so the column keeps only the one navigation callback:
 * expanding itself from the rail.
 */
export type MySidebarRootInjected = {
  /** Toggle the sidebar column through the layout service. */
  toggleSidebar: () => void
}

/**
 * Full component props: layout owner state/actions plus the declared holes'
 * render shares and this package's injected callbacks. The column owns no
 * strings, so there is no locale seat.
 */
export type MySidebarRootComponentProps =
  PropsRuntime<'sidebar'>
  & PropsRenderSlots<'sidebar.workspaces' | 'sidebar.settings' | 'sidebar.footer.action'>
  & MySidebarRootInjected
