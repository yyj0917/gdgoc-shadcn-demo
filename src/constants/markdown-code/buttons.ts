export const buttonCode = `import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

export function ButtonsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Basic variants */}
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      
      {/* Sizes */}
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      
      {/* With icons */}
      <Button size="icon" variant="outline">
        <Download />
      </Button>
      
      {/* Disabled */}
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>Disabled Outline</Button>
    </div>
  )
}`

