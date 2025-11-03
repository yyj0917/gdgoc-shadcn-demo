export const selectCode = `import { Label } from '@/components/ui/label'

export function SelectDemo() {
  return (
    <div className="space-y-2">
      <Label htmlFor="framework">Framework</Label>
      <select 
        id="framework" 
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
      >
        <option>React</option>
        <option>Vue</option>
        <option>Angular</option>
        <option>Svelte</option>
      </select>
    </div>
  )
}`

