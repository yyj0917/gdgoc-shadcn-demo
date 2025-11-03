import { useState } from 'react'
import { CodeTemplate } from '@/components/CodeTemplate'
import { sliderCode } from '@/constants/markdown-code'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'

export function SliderDemo() {
  const [sliderValue, setSliderValue] = useState([50])
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Slider Component</CardTitle>
            <CardDescription>Range input slider</CardDescription>
          </div>
          <CodeTemplate code={sliderCode} title="Slider Code Example">
            <Button variant="outline" size="sm">Code</Button>
          </CodeTemplate>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Slider
          value={sliderValue}
          onValueChange={setSliderValue}
          max={100}
          step={1}
        />
        <div className="text-center text-sm text-muted-foreground">
          Value: {sliderValue[0]}
        </div>
      </CardContent>
    </Card>
  )
}

