export const spinnerCode = `import { useState } from 'react'
import { Spinner } from '@/components/ui/spinner'
import { Button } from '@/components/ui/button'

export function SpinnerDemo() {
  const [loading, setLoading] = useState(false)
  
  const handleClick = async () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Spinner className="size-8" />
        <span>Default spinner</span>
      </div>
      <Button onClick={handleClick} disabled={loading}>
        {loading ? (
          <>
            <Spinner className="mr-2 size-4" />
            Loading...
          </>
        ) : (
          'Start Loading'
        )}
      </Button>
    </div>
  )
}`

