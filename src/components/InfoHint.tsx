import { Info } from 'lucide-react'

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

type InfoHintProps = {
  /** What the icon explains, read by screen readers: "Más información sobre ..." */
  label: string
  children: React.ReactNode
  /** "tooltip" for mouse/keyboard; "popover" opens on tap, so it also works on phones. */
  mode?: 'tooltip' | 'popover'
}

// The "i" icon: extra help on demand. New users find it; experts never see the noise.
// Rule: only OPTIONAL help goes here. Anything the user needs to complete the task stays visible.
export function InfoHint({ label, children, mode = 'tooltip' }: InfoHintProps) {
  const trigger = (
    <button
      type="button"
      aria-label={`Más información sobre ${label}`}
      className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <Info aria-hidden="true" className="size-4" />
    </button>
  )

  if (mode === 'popover') {
    return (
      <Popover>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent className="w-64 text-sm">{children}</PopoverContent>
      </Popover>
    )
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{trigger}</TooltipTrigger>
      <TooltipContent>{children}</TooltipContent>
    </Tooltip>
  )
}
