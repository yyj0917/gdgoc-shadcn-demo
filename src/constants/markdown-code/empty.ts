export const emptyCode = `import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'

export function EmptyDemo() {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <div className="mb-4 rounded-full bg-muted p-6">
        <Search className="size-8 text-muted-foreground" />
      </div>
      <h3 className="mb-2 text-lg font-semibold">No items found</h3>
      <p className="mb-4 text-sm text-muted-foreground">
        Try adjusting your search criteria.
      </p>
      <Button>Add Item</Button>
    </div>
  )
}`

