import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import { emptyCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from 'lucide-react'

export function EmptyDemo() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Empty Component</CardTitle>
            <CardDescription>Empty states</CardDescription>
          </div>
          <CodeTemplate code={emptyCode} title="Empty Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent>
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
      </CardContent>
    </Card>
  )
}

