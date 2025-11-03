import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { progressCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

export function ProgressDemo() {
  const [progress, setProgress] = useState(33)
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Progress Component</CardTitle>
            <CardDescription>Show progress of operations</CardDescription>
          </div>
          <CodeTemplate code={progressCode} title="Progress Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={progress} />
        <div className="flex gap-2">
          <Button onClick={() => setProgress(Math.min(100, progress + 10))}>
            Increase
          </Button>
          <Button onClick={() => setProgress(Math.max(0, progress - 10))}>
            Decrease
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

