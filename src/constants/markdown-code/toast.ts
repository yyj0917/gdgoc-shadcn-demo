export const toastCode = `import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => toast.success('Success!')} variant="outline">
        Success
      </Button>
      <Button onClick={() => toast.error('Error!')} variant="outline">
        Error
      </Button>
      <Button onClick={() => toast.info('Info')} variant="outline">
        Info
      </Button>
      <Button onClick={() => toast.warning('Warning')} variant="outline">
        Warning
      </Button>
    </div>
  )
}`

