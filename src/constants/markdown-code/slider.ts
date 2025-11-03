export const sliderCode = `import { useState } from 'react'
import { Slider } from '@/components/ui/slider'

export function SliderDemo() {
  const [value, setValue] = useState([50])
  
  return (
    <div className="space-y-4">
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        step={1}
      />
      <div className="text-center text-sm text-muted-foreground">
        Value: {value[0]}
      </div>
    </div>
  )
}`

