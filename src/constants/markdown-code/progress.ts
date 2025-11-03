export const progressCode = `import { useState } from 'react'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'

export function ProgressDemo() {
  const [progress, setProgress] = useState(33)
  
  return (
    <div className="space-y-4">
      <Progress value={progress} />
      <div className="flex gap-2">
        <Button onClick={() => setProgress(Math.min(100, progress + 10))}>
          Increase
        </Button>
        <Button onClick={() => setProgress(Math.max(0, progress - 10))}>
          Decrease
        </Button>
      </div>
    </div>
  )
}`

