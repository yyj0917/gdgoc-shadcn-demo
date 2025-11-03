import { forwardRef } from 'react'
import { Settings } from 'lucide-react'
import {
  KbdDemo,
  EmptyDemo,
} from '@/components/demos'

export const OtherSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section id="other" ref={ref} className="scroll-mt-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Settings className="size-6" />
        Other
      </h2>

      <KbdDemo />
      <EmptyDemo />
    </section>
  )
})
OtherSection.displayName = 'OtherSection'

