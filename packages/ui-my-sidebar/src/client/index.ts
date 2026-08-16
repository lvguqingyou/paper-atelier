/** Registers the my-sidebar shell into the layout-owned slot. */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type { MySidebarRootInjected } from './contract/slots.ts'
import { MySidebarRoot } from './MySidebarRoot.tsx'

export type { MySidebarRootComponentProps, MySidebarRootInjected } from './contract/slots.ts'

/** Services required by the my-sidebar plugin. */
export const inject = ['slots', 'layout']

/** Registers the my-sidebar shell and its service callbacks.
 * @param ctx - Client root context.
 */
export function apply(ctx: ClientContext): void {
  const injectProps = (): MySidebarRootInjected => ({
    toggleSidebar: () => { ctx.layout.toggleSidebar() },
  })
  ctx.effect(
    () => ctx.slots.register({
      name: 'sidebar',
      // Re-declares the reference shell's seats so their registrants keep
      // resolving once the reference shell stops loading.
      children: {
        'sidebar.workspaces': { kind: 'single', scope: 'root' },
        'sidebar.settings': { kind: 'single', scope: 'root' },
        'sidebar.footer.action': { kind: 'list', scope: 'root' },
      },
      inject: injectProps,
    }, MySidebarRoot),
    'ui-my-sidebar: slot registration',
  )
}
