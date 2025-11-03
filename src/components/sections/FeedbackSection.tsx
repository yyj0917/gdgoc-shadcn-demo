import { forwardRef } from 'react'
import { Bell } from 'lucide-react'
import {
  AlertDemo,
  AlertDialogDemo,
  ToastDemo,
  SkeletonDemo,
} from '@/components/demos'

export const FeedbackSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section id="feedback" ref={ref} className="scroll-mt-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Bell className="size-6" />
        Feedback & Alerts
      </h2>

      <AlertDemo />
      <AlertDialogDemo />
      <ToastDemo />
      <SkeletonDemo />
    </section>
  )
})
FeedbackSection.displayName = 'FeedbackSection'

