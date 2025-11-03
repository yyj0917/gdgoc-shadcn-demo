import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { toggleCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Toggle } from '@/components/ui/toggle'
import { Zap, Heart, Star } from 'lucide-react'

export function ToggleDemo() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Toggle Component</CardTitle>
            <CardDescription>Switchable button states</CardDescription>
          </div>
          <CodeTemplate code={toggleCode} title="Toggle Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-2">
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
      </CardContent>
    </Card>
  )
}

