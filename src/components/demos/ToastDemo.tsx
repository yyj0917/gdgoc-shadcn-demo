import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { toastCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { CheckCircle2 } from 'lucide-react'

export function ToastDemo() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="size-5" />
              Sonner Toast Component
            </CardTitle>
            <CardDescription>Toast notifications</CardDescription>
          </div>
          <CodeTemplate code={toastCode} title="Toast Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => toast.success('Success message!')} variant="outline">
            Success
          </Button>
          <Button onClick={() => toast.error('Error message!')} variant="outline">
            Error
          </Button>
          <Button onClick={() => toast.info('Info message')} variant="outline">
            Info
          </Button>
          <Button onClick={() => toast.warning('Warning message')} variant="outline">
            Warning
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

