import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  ButtonsSection,
  FormsSection,
  FeedbackSection,
  NavigationSection,
  OverlaysSection,
  DisplaySection,
  OtherSection,
} from '@/components/sections'
import { 
  Download, Bell, ChevronRight, Command as CommandIcon, Eye, Settings, Edit
} from 'lucide-react'

const CATEGORIES = [
  { id: 'buttons', label: 'Buttons & Actions', icon: Download },
  { id: 'forms', label: 'Form Elements', icon: Edit },
  { id: 'feedback', label: 'Feedback & Alerts', icon: Bell },
  { id: 'navigation', label: 'Navigation', icon: ChevronRight },
  { id: 'overlays', label: 'Overlays', icon: CommandIcon },
  { id: 'display', label: 'Display', icon: Eye },
  { id: 'other', label: 'Other', icon: Settings },
]

export default function DemoPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})

  const scrollToSection = (id: string) => {
    const element = sectionRefs.current[id]
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setSelectedCategory(id)
      setTimeout(() => setSelectedCategory(null), 2000)
    }
  }

  const setRef = (id: string) => (el: HTMLElement | null) => {
    sectionRefs.current[id] = el
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-3">
            shadcn/ui Component Demo
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Modern React components built with Tailwind CSS v4
          </p>
          
          {/* Category Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => scrollToSection(category.id)}
                  className="gap-2"
                >
                  <Icon className="size-4" />
                  {category.label}
                </Button>
              )
            })}
          </div>
        </div>

        <ButtonsSection ref={setRef('buttons')} />
        <Separator className="my-12" />
        
        <FormsSection ref={setRef('forms')} />
        <Separator className="my-12" />
        
        <FeedbackSection ref={setRef('feedback')} />
        <Separator className="my-12" />
        
        <NavigationSection ref={setRef('navigation')} />
        <Separator className="my-12" />
        
        <OverlaysSection ref={setRef('overlays')} />
        <Separator className="my-12" />
        
        <DisplaySection ref={setRef('display')} />
        <Separator className="my-12" />
        
        <OtherSection ref={setRef('other')} />

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            Built with ❤️ using React + Vite + Tailwind CSS v4 + shadcn/ui
          </p>
        </div>
      </div>
    </div>
  )
}
