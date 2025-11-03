export const collapsibleCode = `import { useState } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

export function CollapsibleDemo() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <Button variant="outline" className="w-full justify-between">
          <span>@peduarte starred 3 repositories</span>
          <ChevronRight className={\`size-4 transition-transform \${isOpen ? 'rotate-90' : ''}\`} />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-2 mt-4">
        <div className="rounded-md border px-4 py-2">
          @radix-ui/primitives
        </div>
        <div className="rounded-md border px-4 py-2">
          @radix-ui/colors
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}`

