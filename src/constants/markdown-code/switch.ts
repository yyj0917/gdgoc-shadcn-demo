export const switchCode = `import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

export function SwitchDemo() {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="airplane-mode" />
        <Label htmlFor="airplane-mode">Airplane Mode</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="notifications" defaultChecked />
        <Label htmlFor="notifications">Enable Notifications</Label>
      </div>
    </div>
  )
}`

