import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { CodeTemplate } from '@/components/CodeTemplate'
import * as codeExamples from '@/constants/markdown-code'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Calendar } from '@/components/ui/calendar'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@/components/ui/menubar'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { Slider } from '@/components/ui/slider'
import { Spinner } from '@/components/ui/spinner'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Toggle } from '@/components/ui/toggle'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Download, Loader2, Calendar as CalendarIcon, Menu, CheckCircle2, AlertCircle, 
  Info, Rocket, Settings, Heart, Star,
  Zap, Bell, ChevronRight, 
  Search, Command as CommandIcon, MoreVertical,
  Eye, Edit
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
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(33)
  const [sliderValue, setSliderValue] = useState([50])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})

  const handleLoadingDemo = async () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.success('Loading completed!')
    }, 2000)
  }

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

        {/* BUTTONS & ACTIONS CATEGORY */}
        <section id="buttons" ref={setRef('buttons')} className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Download className="size-6" />
            Buttons & Actions
          </h2>

          {/* Button */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="size-5" />
                    Button Component
                  </CardTitle>
                  <CardDescription>
                    A versatile button component with multiple variants and sizes
                  </CardDescription>
                </div>
                <CodeTemplate code={codeExamples.buttonCode} title="Button Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="default">Default</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon" variant="outline">
                  <Download />
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button disabled>Disabled</Button>
                <Button variant="outline" disabled>Disabled Outline</Button>
              </div>
            </CardContent>
          </Card>

          {/* Toggle */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Toggle Component</CardTitle>
                  <CardDescription>Switchable button states</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.toggleCode} title="Toggle Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2">
                <Toggle aria-label="Toggle italic">
                  <Zap className="size-4" />
                </Toggle>
                <Toggle aria-label="Toggle bold" pressed>
                  <Heart className="size-4" />
                </Toggle>
                <Toggle aria-label="Toggle underline" disabled>
                  <Star className="size-4" />
                </Toggle>
              </div>
            </CardContent>
          </Card>

          {/* Badge */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Badge Component</CardTitle>
                  <CardDescription>Compact status indicators</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.badgeCode} title="Badge Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-3">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Progress Component</CardTitle>
                  <CardDescription>Show progress of operations</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.progressCode} title="Progress Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={progress} />
              <div className="flex gap-2">
                <Button onClick={() => setProgress(Math.min(100, progress + 10))}>
                  Increase
                </Button>
                <Button onClick={() => setProgress(Math.max(0, progress - 10))}>
                  Decrease
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Slider */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Slider Component</CardTitle>
                  <CardDescription>Range input slider</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.sliderCode} title="Slider Code Example">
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

          {/* Spinner */}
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
                <CodeTemplate code={codeExamples.spinnerCode} title="Spinner Code Example">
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
        </section>

        <Separator className="my-12" />

        {/* FORMS CATEGORY */}
        <section id="forms" ref={setRef('forms')} className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Edit className="size-6" />
            Form Elements
          </h2>

          {/* Input */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Input Component</CardTitle>
                  <CardDescription>Text input fields</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.inputCode} title="Input Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Email" type="email" />
              <Input placeholder="Password" type="password" />
              <Input disabled placeholder="Disabled input" />
            </CardContent>
          </Card>

          {/* Textarea */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Textarea Component</CardTitle>
                  <CardDescription>Multi-line text input</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.textareaCode} title="Textarea Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea placeholder="Type your message here..." rows={4} />
            </CardContent>
          </Card>

          {/* Select */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Select Component</CardTitle>
                  <CardDescription>Dropdown selection</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.selectCode} title="Select Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="framework">Framework</Label>
                <select id="framework" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>React</option>
                  <option>Vue</option>
                  <option>Angular</option>
                  <option>Svelte</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Checkbox */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Checkbox Component</CardTitle>
                  <CardDescription>Boolean input</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.checkboxCode} title="Checkbox Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Accept terms and conditions</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="disabled" disabled />
                <Label htmlFor="disabled">Disabled checkbox</Label>
              </div>
            </CardContent>
          </Card>

          {/* Radio Group */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Radio Group Component</CardTitle>
                  <CardDescription>Single selection from options</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.radioCode} title="Radio Group Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <RadioGroup defaultValue="option-one">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-one" id="option-one" />
                  <Label htmlFor="option-one">Option One</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-two" id="option-two" />
                  <Label htmlFor="option-two">Option Two</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Switch */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Switch Component</CardTitle>
                  <CardDescription>Toggle switch</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.switchCode} title="Switch Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch id="airplane-mode" />
                <Label htmlFor="airplane-mode">Airplane Mode</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="notifications" defaultChecked />
                <Label htmlFor="notifications">Enable Notifications</Label>
              </div>
            </CardContent>
          </Card>

          {/* Calendar */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="size-5" />
                    Calendar Component
                  </CardTitle>
                  <CardDescription>Date picker</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.calendarCode} title="Calendar Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          {/* Label */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Label Component</CardTitle>
                  <CardDescription>Form labels</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.labelCode} title="Label Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="email-2">Email</Label>
                <Input id="email-2" placeholder="name@example.com" />
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12" />

        {/* FEEDBACK & ALERTS CATEGORY */}
        <section id="feedback" ref={setRef('feedback')} className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Bell className="size-6" />
            Feedback & Alerts
          </h2>

          {/* Alert */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Alert Component</CardTitle>
                  <CardDescription>Contextual alerts</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.alertCode} title="Alert Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Rocket className="size-4" />
                <AlertTitle>Heads up!</AlertTitle>
                <AlertDescription>
                  This is a default alert message.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Your session has expired. Please log in again.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Alert Dialog */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Alert Dialog Component</CardTitle>
                  <CardDescription>Confirmation dialogs</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.alertDialogCode} title="Alert Dialog Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">Delete Account</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete your account
                      and remove your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>

          {/* Sonner Toast */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="size-5" />
                    Sonner Toast Component
                  </CardTitle>
                  <CardDescription>Toast notifications</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.toastCode} title="Toast Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => toast.success('Success message!')} variant="outline">
                  Success
                </Button>
                <Button onClick={() => toast.error('Error message!')} variant="outline">
                  Error
                </Button>
                <Button onClick={() => toast.info('Info message')} variant="outline">
                  Info
                </Button>
                <Button onClick={() => toast.warning('Warning message')} variant="outline">
                  Warning
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Skeleton */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Skeleton Component</CardTitle>
                  <CardDescription>Loading placeholders</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.skeletonCode} title="Skeleton Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
                <Skeleton className="h-4 w-[150px]" />
              </div>
              <div className="flex items-center space-x-4">
                <Skeleton className="size-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12" />

        {/* NAVIGATION CATEGORY */}
        <section id="navigation" ref={setRef('navigation')} className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <ChevronRight className="size-6" />
            Navigation
          </h2>

          {/* Breadcrumb */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Breadcrumb Component</CardTitle>
                  <CardDescription>Navigation breadcrumbs</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.breadcrumbCode} title="Breadcrumb Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Home</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Components</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Demo</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </CardContent>
          </Card>

          {/* Dropdown Menu */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Dropdown Menu Component</CardTitle>
                  <CardDescription>Context menus</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.dropdownMenuCode} title="Dropdown Menu Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    Open Menu <MoreVertical className="ml-2 size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Team</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>

          {/* Navigation Menu */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Navigation Menu Component</CardTitle>
                  <CardDescription>Site navigation</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.navigationMenuCode} title="Navigation Menu Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <NavigationMenuLink className="block p-4 hover:bg-accent rounded">
                        <div className="font-medium">Alert Dialog</div>
                        <div className="text-sm text-muted-foreground">
                          A modal dialog that interrupts the user.
                        </div>
                      </NavigationMenuLink>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink className="px-4 py-2 hover:bg-accent rounded">
                      Documentation
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink className="px-4 py-2 hover:bg-accent rounded">
                      About
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </CardContent>
          </Card>

          {/* Menubar */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Menubar Component</CardTitle>
                  <CardDescription>Application menu bar</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.menubarCode} title="Menubar Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Menubar>
                <MenubarMenu>
                  <MenubarTrigger>File</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>New File</MenubarItem>
                    <MenubarItem>Open File</MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>Exit</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                  <MenubarTrigger>Edit</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>Cut</MenubarItem>
                    <MenubarItem>Copy</MenubarItem>
                    <MenubarItem>Paste</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
              </Menubar>
            </CardContent>
          </Card>

          {/* Context Menu */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Context Menu Component</CardTitle>
                  <CardDescription>Right-click menu</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.contextMenuCode} title="Context Menu Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <ContextMenu>
                <ContextMenuTrigger className="flex h-40 w-full items-center justify-center rounded-lg border border-dashed">
                  Right-click me
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuItem>Back</ContextMenuItem>
                  <ContextMenuItem>Forward</ContextMenuItem>
                  <ContextMenuItem>Reload</ContextMenuItem>
                  <ContextMenuItem>Save As...</ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12" />

        {/* OVERLAYS CATEGORY */}
        <section id="overlays" ref={setRef('overlays')} className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <CommandIcon className="size-6" />
            Overlays
          </h2>

          {/* Dialog */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Dialog Component</CardTitle>
                  <CardDescription>Modal dialogs</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.dialogCode} title="Dialog Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogDescription>
                      Make changes to your profile here. Click save when you're done.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" defaultValue="Pedro Duarte" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="username">Username</Label>
                      <Input id="username" defaultValue="@peduarte" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button>Save changes</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Drawer */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Drawer Component</CardTitle>
                  <CardDescription>Slide-over panel</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.drawerCode} title="Drawer Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Drawer>
                <DrawerTrigger asChild>
                  <Button variant="outline">Open Drawer</Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>This is a Drawer!</DrawerTitle>
                    <DrawerDescription>
                      You can place any content here.
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground">
                      This drawer component is perfect for mobile-first designs.
                    </p>
                  </div>
                  <DrawerFooter>
                    <Button>Save changes</Button>
                    <DrawerClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </CardContent>
          </Card>

          {/* Sheet */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Sheet Component</CardTitle>
                  <CardDescription>Side panel overlay</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.sheetCode} title="Sheet Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Open Sheet</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Edit Profile</SheetTitle>
                    <SheetDescription>
                      Make changes to your profile here.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="grid gap-4 p-4">
                    <div className="space-y-2">
                      <Label htmlFor="name-sheet">Name</Label>
                      <Input id="name-sheet" defaultValue="Pedro Duarte" />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </CardContent>
          </Card>

          {/* Popover */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Popover Component</CardTitle>
                  <CardDescription>Floating content</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.popoverCode} title="Popover Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">Open Popover</Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <h4 className="font-medium leading-none">Dimensions</h4>
                      <p className="text-sm text-muted-foreground">
                        Set the dimensions for the layer.
                      </p>
                    </div>
                    <div className="grid gap-2">
                      <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="width">Width</Label>
                        <Input id="width" defaultValue="100%" className="col-span-2" />
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>

          {/* Tooltip */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Tooltip Component</CardTitle>
                  <CardDescription>Hover information</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.tooltipCode} title="Tooltip Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <TooltipProvider>
                <div className="flex gap-4">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">Hover me</Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>This is a tooltip</p>
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">
                        <Info className="size-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Add to library</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </CardContent>
          </Card>

          {/* Collapsible */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Collapsible Component</CardTitle>
                  <CardDescription>Expand/collapse content</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.collapsibleCode} title="Collapsible Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    <span>@peduarte starred 3 repositories</span>
                    <ChevronRight className={`size-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-2 mt-4">
                  <div className="rounded-md border px-4 py-2">
                    @radix-ui/primitives
                  </div>
                  <div className="rounded-md border px-4 py-2">
                    @radix-ui/colors
                  </div>
                  <div className="rounded-md border px-4 py-2">
                    @stitches/react
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12" />

        {/* DISPLAY CATEGORY */}
        <section id="display" ref={setRef('display')} className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Eye className="size-6" />
            Display
          </h2>

          {/* Accordion */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Menu className="size-5" />
                    Accordion Component
                  </CardTitle>
                  <CardDescription>Collapsible content sections</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.accordionCode} title="Accordion Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>What is React?</AccordionTrigger>
                  <AccordionContent>
                    React is a JavaScript library for building user interfaces.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>What is shadcn/ui?</AccordionTrigger>
                  <AccordionContent>
                    shadcn/ui is a collection of re-usable components.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>What is Tailwind CSS?</AccordionTrigger>
                  <AccordionContent>
                    Tailwind CSS is a utility-first CSS framework.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Tabs Component</CardTitle>
                  <CardDescription>Tabbed interface</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.tabsCode} title="Tabs Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="account" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="account">Account</TabsTrigger>
                  <TabsTrigger value="password">Password</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <Card>
                    <CardHeader>
                      <CardTitle>Account</CardTitle>
                      <CardDescription>
                        Make changes to your account here.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Account settings content.
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="password">
                  <Card>
                    <CardHeader>
                      <CardTitle>Password</CardTitle>
                      <CardDescription>
                        Change your password here.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Password settings content.
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="settings">
                  <Card>
                    <CardHeader>
                      <CardTitle>Settings</CardTitle>
                      <CardDescription>
                        Manage your settings here.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Settings content.
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Table */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Table Component</CardTitle>
                  <CardDescription>Data tables</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.tableCode} title="Table Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableCaption>A list of recent invoices.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Invoice</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">INV001</TableCell>
                    <TableCell>Paid</TableCell>
                    <TableCell>Credit Card</TableCell>
                    <TableCell className="text-right">$250.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">INV002</TableCell>
                    <TableCell>Pending</TableCell>
                    <TableCell>PayPal</TableCell>
                    <TableCell className="text-right">$150.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">INV003</TableCell>
                    <TableCell>Unpaid</TableCell>
                    <TableCell>Bank Transfer</TableCell>
                    <TableCell className="text-right">$350.00</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Avatar */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Avatar Component</CardTitle>
                  <CardDescription>User avatars</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.avatarCode} title="Avatar Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
                  <AvatarFallback>VC</AvatarFallback>
                </Avatar>
              </div>
            </CardContent>
          </Card>

          {/* Separator */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Separator Component</CardTitle>
                  <CardDescription>Visual dividers</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.separatorCode} title="Separator Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <div className="space-y-1">
                  <h4 className="text-sm font-medium">Radix Primitives</h4>
                  <p className="text-sm text-muted-foreground">
                    An open-source UI component library.
                  </p>
                </div>
                <Separator className="my-4" />
                <div className="flex h-5 items-center space-x-4 text-sm">
                  <div>Blog</div>
                  <Separator orientation="vertical" />
                  <div>Docs</div>
                  <Separator orientation="vertical" />
                  <div>Source</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12" />

        {/* OTHER CATEGORY */}
        <section id="other" ref={setRef('other')} className="scroll-mt-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Settings className="size-6" />
            Other
          </h2>

          {/* Kbd */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Kbd Component</CardTitle>
                  <CardDescription>Keyboard shortcuts</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.kbdCode} title="Kbd Code Example">
                  <Button variant="outline" size="sm">Code</Button>
                </CodeTemplate>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
                  <span className="text-xs">⌘</span>K
                </kbd>
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
                  <span className="text-xs">⇧</span>⌘P
                </kbd>
              </div>
            </CardContent>
          </Card>

          {/* Empty */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Empty Component</CardTitle>
                  <CardDescription>Empty states</CardDescription>
                </div>
                <CodeTemplate code={codeExamples.emptyCode} title="Empty Code Example">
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
        </section>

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
