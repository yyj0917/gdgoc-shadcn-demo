export const toggleCode = `import { Toggle } from '@/components/ui/toggle'
import { Zap, Heart, Star } from 'lucide-react'

export function ToggleDemo() {
  return (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Toggle italic">
        <Zap className="size-4" />
      </Toggle>
      <Toggle aria-label="Toggle bold" pressed>
        <Heart className="size-4" />
      </Toggle>
      <Toggle aria-label="Toggle underline" disabled>
        <Star className="size-4" />
      </Toggle>
    </div>
  )
}`

