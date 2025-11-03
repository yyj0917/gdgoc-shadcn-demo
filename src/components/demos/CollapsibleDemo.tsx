import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { collapsibleCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ChevronRight } from 'lucide-react'

export function CollapsibleDemo() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Collapsible Component</CardTitle>
            <CardDescription>Expand/collapse content</CardDescription>
          </div>
          <CodeTemplate code={collapsibleCode} title="Collapsible Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent>
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              <span>@peduarte starred 3 repositories</span>
              <ChevronRight className={`size-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2 mt-4">
            <div className="rounded-md border px-4 py-2">
              @radix-ui/primitives
            </div>
            <div className="rounded-md border px-4 py-2">
              @radix-ui/colors
            </div>
            <div className="rounded-md border px-4 py-2">
              @stitches/react
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}

