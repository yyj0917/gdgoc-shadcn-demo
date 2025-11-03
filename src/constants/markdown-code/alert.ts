export const alertCode = `import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Rocket, AlertCircle } from 'lucide-react'

export function AlertDemo() {
  return (
    <div className="space-y-4">
      <Alert>
        <Rocket className="size-4" />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
          This is a default alert message.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertCircle className="size-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Your session has expired. Please log in again.
        </AlertDescription>
      </Alert>
    </div>
  )
}`

