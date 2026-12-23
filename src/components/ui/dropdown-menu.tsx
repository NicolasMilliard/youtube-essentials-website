// Adapted from shadcn/ui's New York DropdownMenu.
import * as Menu from '@radix-ui/react-dropdown-menu'
import type { ComponentProps } from 'react'

export const DropdownMenu = Menu.Root
export const DropdownMenuTrigger = Menu.Trigger
export function DropdownMenuContent({
  navigationLabel,
  ...props
}: ComponentProps<typeof Menu.Content> & { navigationLabel: string }) {
  return (
    <Menu.Portal>
      <div role="navigation" aria-label={navigationLabel}>
        <Menu.Content
          sideOffset={8}
          align="end"
          className="menu z-50 motion-safe:animate-menu-in motion-safe:data-[state=closed]:animate-menu-out max-h-(--radix-dropdown-menu-content-available-height) min-w-40 origin-(--radix-dropdown-menu-content-transform-origin) overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-lg"
          {...props}
        />
      </div>
    </Menu.Portal>
  )
}
export function DropdownMenuItem(props: ComponentProps<typeof Menu.Item>) {
  return (
    <Menu.Item
      className="flex min-h-11 cursor-pointer items-center justify-between rounded-xl px-3 text-sm font-medium outline-hidden data-highlighted:bg-muted focus-visible:not-hover:inset-ring focus-visible:not-hover:inset-ring-subtle"
      {...props}
    />
  )
}
