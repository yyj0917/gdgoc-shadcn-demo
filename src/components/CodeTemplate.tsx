import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'

interface CodeTemplateProps {
  code: string
  title?: string
  description?: string
  children: React.ReactNode
}

export function CodeTemplate({
  code,
  title = 'Code Example',
  description,
  children,
}: CodeTemplateProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    toast.success('Code copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div className="flex-1 overflow-auto relative">
          <div className="absolute top-2 right-2 z-10">
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              {copied ? (
                <>
                  <Check className="size-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  Copy
                </>
              )}
            </Button>
          </div>
          <pre className="overflow-x-auto p-4 rounded-lg bg-slate-950 text-slate-100 text-sm font-mono">
            <code>{code}</code>
          </pre>
        </div>
      </DialogContent>
    </Dialog>
  )
}

