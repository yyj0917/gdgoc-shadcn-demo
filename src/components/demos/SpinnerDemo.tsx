import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { spinnerCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export function SpinnerDemo() {
  const [loading, setLoading] = useState(false)

  const handleLoadingDemo = async () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.success('Loading completed!')
    }, 2000)
  }
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Loader2 className="size-5" />
              Spinner Component
            </CardTitle>
            <CardDescription>Loading indicators</CardDescription>
          </div>
          <CodeTemplate code={spinnerCode} title="Spinner Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Spinner className="size-8" />
          <span className="text-sm text-muted-foreground">Default spinner</span>
        </div>
        <Button onClick={handleLoadingDemo} disabled={loading} className="w-full sm:w-auto">
          {loading ? (
            <>
              <Spinner className="mr-2 size-4" />
              Loading...
            </>
          ) : (
            'Simulate Loading'
          )}
        </Button>
      </CardContent>
    </Card>
  )
}

