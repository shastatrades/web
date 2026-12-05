// web/npm/hono-tabs/PageTabs.tsx

import type { FC, Child } from 'hono/jsx'
import { Tabs, type TabsVariant } from './tabs'


export const PageTabs = (({ page, loader, pages, name, variant }) => {
  return <>
    <Tabs variant={variant} align="center" name={name} tabs={
      pages.map(p => ({
        id: p.id,
        label: p.label,
        isInitiallyActive: page === p.id,
        content: <>
          <div id={p.id}>
            {page === p.id ? p.content : loader}
          </div>
        </>
      }))
    } />
  </>
}) satisfies FC<{ page: string, loader: Child, name: string, pages: { id: string, label: string, content: Child }[], variant?: TabsVariant }>


export type PageTabsParameters = Parameters<typeof PageTabs>[0]
