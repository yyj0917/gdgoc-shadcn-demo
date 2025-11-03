import { forwardRef } from 'react'
import { Command as CommandIcon } from 'lucide-react'
import {
  DialogDemo,
  DrawerDemo,
  SheetDemo,
  PopoverDemo,
  TooltipDemo,
  CollapsibleDemo,
} from '@/components/demos'

export const OverlaysSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section id="overlays" ref={ref} className="scroll-mt-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <CommandIcon className="size-6" />
        Overlays
      </h2>

      <DialogDemo />
      <DrawerDemo />
      <SheetDemo />
      <PopoverDemo />
      <TooltipDemo />
      <CollapsibleDemo />
    </section>
  )
})
OverlaysSection.displayName = 'OverlaysSection'

