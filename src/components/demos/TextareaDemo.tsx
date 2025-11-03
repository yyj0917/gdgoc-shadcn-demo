import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { textareaCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

export function TextareaDemo() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Textarea Component</CardTitle>
            <CardDescription>Multi-line text input</CardDescription>
          </div>
          <CodeTemplate code={textareaCode} title="Textarea Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent>
        <Textarea placeholder="Type your message here..." rows={4} />
      </CardContent>
    </Card>
  )
}

