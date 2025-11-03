import { forwardRef } from 'react'
import { Eye } from 'lucide-react'
import {
  AccordionDemo,
  TabsDemo,
  TableDemo,
  AvatarDemo,
  SeparatorDemo,
} from '@/components/demos'

export const DisplaySection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section id="display" ref={ref} className="scroll-mt-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Eye className="size-6" />
        Display
      </h2>

      <AccordionDemo />
      <TabsDemo />
      <TableDemo />
      <AvatarDemo />
      <SeparatorDemo />
    </section>
  )
})
DisplaySection.displayName = 'DisplaySection'

