import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { selectCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'

export function SelectDemo() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Select Component</CardTitle>
            <CardDescription>Dropdown selection</CardDescription>
          </div>
          <CodeTemplate code={selectCode} title="Select Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="framework">Framework</Label>
          <select id="framework" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option>React</option>
            <option>Vue</option>
            <option>Angular</option>
            <option>Svelte</option>
          </select>
        </div>
      </CardContent>
    </Card>
  )
}

