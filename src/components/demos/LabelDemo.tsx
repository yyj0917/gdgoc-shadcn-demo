import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { labelCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

export function LabelDemo() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Label Component</CardTitle>
            <CardDescription>Form labels</CardDescription>
          </div>
          <CodeTemplate code={labelCode} title="Label Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="email-2">Email</Label>
          <Input id="email-2" placeholder="name@example.com" />
        </div>
      </CardContent>
    </Card>
  )
}

