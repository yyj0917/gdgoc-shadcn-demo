# shadcn/ui Component Demo

A modern React demo application showcasing shadcn/ui components with Tailwind CSS v4, Vite, and TypeScript.

## 🚀 Features

This demo showcases **50+ shadcn/ui components** organized by category:

### Buttons & Actions
- **Button** - Versatile button with variants and sizes
- **Toggle** - Switchable button states
- **Badge** - Status indicators
- **Progress** - Operation progress bars
- **Slider** - Range input slider
- **Spinner** - Loading indicators

### Form Elements
- **Input** - Text input fields
- **Textarea** - Multi-line text input
- **Select** - Dropdown selection
- **Checkbox** - Boolean input
- **Radio Group** - Single selection
- **Switch** - Toggle switch
- **Calendar** - Date picker
- **Label** - Form labels
- **Input Group** - Grouped inputs
- **Input OTP** - OTP code input

### Feedback & Alerts
- **Alert** - Contextual alerts
- **Alert Dialog** - Confirmation dialogs
- **Sonner** - Toast notifications
- **Skeleton** - Loading placeholders

### Navigation
- **Breadcrumb** - Navigation breadcrumbs
- **Dropdown Menu** - Context menus
- **Navigation Menu** - Site navigation
- **Menubar** - Application menu bar
- **Context Menu** - Right-click menu

### Overlays
- **Dialog** - Modal dialogs
- **Drawer** - Slide-over panel
- **Sheet** - Side panel
- **Popover** - Floating content
- **Tooltip** - Hover information
- **Collapsible** - Expand/collapse

### Display
- **Accordion** - Collapsible sections
- **Tabs** - Tabbed interface
- **Table** - Data tables
- **Avatar** - User avatars
- **Separator** - Visual dividers
- **Card** - Container cards
- **Aspect Ratio** - Responsive containers
- **Empty** - Empty states

### Other
- **Kbd** - Keyboard shortcuts
- **Command** - Command palette
- **Resizable** - Resizable panels
- **Scroll Area** - Custom scrollbars
- **Pagination** - Page navigation
- **Hover Card** - Hover tooltips
- **Toggle Group** - Button groups

**50+ components** in total with interactive demos!

## 🛠️ Tech Stack

- ⚛️ **React 19** - Latest React with modern features
- ⚡ **Vite 7** - Fast build tool and dev server
- 🎨 **Tailwind CSS v4** - Utility-first CSS framework with latest features
- 📦 **shadcn/ui** - Re-usable component collection
- 📝 **TypeScript** - Type-safe development
- 🔧 **Radix UI** - Unstyled, accessible component primitives
- 🎯 **Lucide React** - Beautiful icons
- 🔔 **Sonner** - Toast notifications
- 📅 **react-day-picker** - Date selection component
- 🎪 **vaul** - Drawer component

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
gdgoc-shadcn-demo/
├── src/
│   ├── components/
│   │   └── ui/              # 50+ shadcn/ui components
│   │       ├── alert.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── accordion.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── calendar.tsx
│   │       ├── card.tsx
│   │       ├── checkbox.tsx
│   │       ├── collapsible.tsx
│   │       ├── command.tsx
│   │       ├── context-menu.tsx
│   │       ├── dialog.tsx
│   │       ├── drawer.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── empty.tsx
│   │       ├── form.tsx
│   │       ├── hover-card.tsx
│   │       ├── input.tsx
│   │       ├── input-otp.tsx
│   │       ├── kbd.tsx
│   │       ├── label.tsx
│   │       ├── menubar.tsx
│   │       ├── navigation-menu.tsx
│   │       ├── pagination.tsx
│   │       ├── popover.tsx
│   │       ├── progress.tsx
│   │       ├── radio-group.tsx
│   │       ├── resizable.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── skeleton.tsx
│   │       ├── slider.tsx
│   │       ├── sonner.tsx
│   │       ├── spinner.tsx
│   │       ├── switch.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       ├── toggle.tsx
│   │       ├── toggle-group.tsx
│   │       └── tooltip.tsx
│   ├── lib/
│   │   └── utils.ts         # Utility functions
│   ├── pages/
│   │   └── DemoPage.tsx     # Comprehensive demo page
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles with Tailwind v4
├── components.json          # shadcn/ui configuration
├── package.json
└── README.md
```

## 🎨 Styling

This project uses **Tailwind CSS v4** with the new `@import` syntax:

```css
@import "tailwindcss";

@theme {
  /* Custom theme variables */
}
```

## 🔧 Configuration

### shadcn/ui

Configured via `components.json`:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true
  }
}
```

### Path Aliases

Configured in `vite.config.ts` and `tsconfig.app.json`:

- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/hooks` → `src/hooks`

## 📚 Component Examples

### Button

```tsx
import { Button } from '@/components/ui/button'

<Button variant="default">Click me</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
```

### Accordion

```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question?</AccordionTrigger>
    <AccordionContent>Answer here</AccordionContent>
  </AccordionItem>
</Accordion>
```

### Calendar

```tsx
import { Calendar } from '@/components/ui/calendar'

const [date, setDate] = useState<Date | undefined>(new Date())

<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
/>
```

### Toast Notifications

```tsx
import { toast } from 'sonner'

toast.success('Success!')
toast.error('Error!')
toast.info('Info')
toast.warning('Warning')
```

## 🎯 Best Practices

- ✅ Minimal `use client` usage
- ✅ Functional components with hooks
- ✅ Type-safe with TypeScript
- ✅ Accessible components
- ✅ Mobile-first responsive design
- ✅ Modern React patterns
- ✅ Clean code architecture

## 📖 Learn More

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vite Documentation](https://vite.dev)
- [React Documentation](https://react.dev)
- [Radix UI](https://www.radix-ui.com)

## 📄 License

MIT

## 🙏 Acknowledgments

Built with ❤️ using amazing open source tools and libraries.
