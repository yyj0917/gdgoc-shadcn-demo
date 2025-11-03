import { forwardRef } from 'react'
import { Edit } from 'lucide-react'
import {
  InputDemo,
  TextareaDemo,
  SelectDemo,
  CheckboxDemo,
  RadioDemo,
  SwitchDemo,
  CalendarDemo,
  LabelDemo,
} from '@/components/demos'

export const FormsSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section id="forms" ref={ref} className="scroll-mt-8">  
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Edit className="size-6" />
        Form Elements
      </h2>

      <InputDemo />
      <TextareaDemo />
      <SelectDemo />
      <CheckboxDemo />
      <RadioDemo />
      <SwitchDemo />
      <CalendarDemo />
      <LabelDemo />
    </section>
  )
})
FormsSection.displayName = 'FormsSection'

