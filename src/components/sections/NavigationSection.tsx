import { forwardRef } from 'react'
import { ChevronRight } from 'lucide-react'
import {
  BreadcrumbDemo,
  DropdownMenuDemo,
  NavigationMenuDemo,
  MenubarDemo,
  ContextMenuDemo,
} from '@/components/demos'

export const NavigationSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section id="navigation" ref={ref} className="scroll-mt-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <ChevronRight className="size-6" />
        Navigation
      </h2>

      <BreadcrumbDemo />
      <DropdownMenuDemo />
      <NavigationMenuDemo />
      <MenubarDemo />
      <ContextMenuDemo />
    </section>
  )
})
NavigationSection.displayName = 'NavigationSection'

