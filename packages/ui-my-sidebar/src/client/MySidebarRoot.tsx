/**
 * My-sidebar shell: a rewrite of the sidebar column. Keeps the same region
 * seats the reference shell declares (workspaces region, settings foot) so
 * their registrants keep working, but restyles the shell itself. The brand
 * wordmark, the New Session pill, and the collapse toggle all live on the
 * ui-shell topbar now — this column is pure navigation: browsing region on
 * top, settings foot below. Collapse stays a width switch: the rail renders
 * the navigation icons only.
 */
import clsx from 'clsx'
import type { MySidebarRootComponentProps } from './contract/slots.ts'
import css from './MySidebarRoot.module.css'

/**
 * Render the rewritten sidebar column shell.
 * @param props - composed slot props (runtime share + injected callbacks, contract/slots.ts).
 * @returns the sidebar element tree.
 */
export function MySidebarRoot({
  collapsed,
  toggleSidebar,
  renderSlot,
}: MySidebarRootComponentProps) {
  const wide = !collapsed

  return (
    <div className={clsx(css.root, !wide && css.rail)}>
      {/* The browsing region fills the column between the top edge and the
          foot in both states; its rail icon column rides the same slot. */}
      <div className={css.regionArea}>
        {renderSlot('sidebar.workspaces', {
          wide,
          expandSidebar: () => { if (collapsed) toggleSidebar() },
        })}
      </div>

      {/* Footer actions stack above Settings in both sidebar widths. */}
      <div className={css.footArea}>
        <div className={css.footerActions}>
          {renderSlot('sidebar.footer.action', { wide })}
        </div>
        <div className={css.settingsArea}>
          {renderSlot('sidebar.settings', { wide })}
        </div>
      </div>
    </div>
  )
}
