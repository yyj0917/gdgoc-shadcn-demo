import { forwardRef } from 'react'
import { Download } from 'lucide-react'
import {
  ButtonDemo,
  ToggleDemo,
  BadgeDemo,
  ProgressDemo,
  SliderDemo,
  SpinnerDemo,
} from '@/components/demos'

export const ButtonsSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section id="buttons" ref={ref} className="scroll-mt-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Download className="size-6" />
        Buttons & Actions
      </h2>

      <ButtonDemo />
      <ToggleDemo />
      <BadgeDemo />
      <ProgressDemo />
      <SliderDemo />
      <SpinnerDemo />
    </section>
  )
})
ButtonsSection.displayName = 'ButtonsSection'

