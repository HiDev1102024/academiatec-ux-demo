import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Check, Heart, LoaderCircle, Save } from 'lucide-react'

import { InfoHint } from '@/components/InfoHint'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'

// Chapter 4: microinteractions with Motion.
// reducedMotion="user": if the OS asks for less motion, Motion skips transform animations.
export function MicroDemo() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-lg border bg-card p-4">
          <h3 className="font-semibold">Retroalimentación inmediata</h3>
          <div className="flex flex-wrap items-center gap-4">
            <SaveButton />
            <FavoriteButton />
          </div>
        </section>
        <PerformanceCompare />
      </div>
    </MotionConfig>
  )
}

type SaveState = 'idle' | 'saving' | 'saved'

function SaveButton() {
  const [state, setState] = useState<SaveState>('idle')
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function save() {
    setState('saving')
    // Simulated request: 1.2 s saving, then "saved" for 2 s.
    timers.current.push(
      window.setTimeout(() => {
        setState('saved')
        timers.current.push(window.setTimeout(() => setState('idle'), 2000))
      }, 1200),
    )
  }

  const content = {
    idle: { icon: <Save aria-hidden="true" />, text: 'Guardar avance' },
    saving: { icon: <LoaderCircle aria-hidden="true" className="animate-spin" />, text: 'Guardando…' },
    saved: { icon: <Check aria-hidden="true" />, text: 'Guardado' },
  }[state]

  return (
    <>
      <Button onClick={save} aria-disabled={state === 'saving'} className="min-w-40">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state}
            className="inline-flex items-center gap-2"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {content.icon}
            {content.text}
          </motion.span>
        </AnimatePresence>
      </Button>
      {/* The animation is for the eyes; role="status" tells screen readers the same thing. */}
      <span role="status" className="sr-only">
        {state === 'saving' ? 'Guardando' : state === 'saved' ? 'Avance guardado' : ''}
      </span>
    </>
  )
}

function FavoriteButton() {
  const [favorite, setFavorite] = useState(false)
  return (
    <motion.button
      type="button"
      aria-pressed={favorite}
      aria-label="Marcar curso como favorito"
      onClick={() => setFavorite((value) => !value)}
      whileTap={{ scale: 0.85 }}
      className="inline-flex size-10 items-center justify-center rounded-full border hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <motion.span animate={{ scale: favorite ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.3 }}>
        <Heart aria-hidden="true" className={cn('size-5', favorite && 'fill-red-600 text-red-600')} />
      </motion.span>
    </motion.button>
  )
}

// Open DevTools > Rendering > "Paint flashing" (or the Performance panel) and compare both panels.
function PerformanceCompare() {
  const [open, setOpen] = useState(false)
  return (
    <section className="space-y-4 rounded-lg border bg-card p-4">
      <h3 className="font-semibold">Qué propiedades animar</h3>
      <div className="flex items-center gap-3">
        <Switch id="perf-toggle" checked={open} onCheckedChange={setOpen} />
        <Label htmlFor="perf-toggle">Mostrar aviso en ambos paneles</Label>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <p className="flex items-center gap-1 text-xs font-medium text-destructive">
            Más costoso: anima height
            <InfoHint label="animar height">
              Recalcula el layout; puede ser adecuado si el contenido debe desplazar lo que sigue, como en un acordeón.
            </InfoHint>
          </p>
          <motion.div
            className="overflow-hidden rounded-md bg-red-50 text-sm"
            initial={false}
            animate={{ height: open ? 72 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="p-3">Nueva tarea publicada.</p>
          </motion.div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-success">Más eficiente: opacity y transform</p>
          {/* opacity + transform avoid recalculating layout on every frame */}
          <motion.div
            className="rounded-md bg-green-50 text-sm"
            initial={false}
            animate={{ opacity: open ? 1 : 0, y: open ? 0 : -8 }}
            transition={{ duration: 0.4 }}
            aria-hidden={!open}
          >
            <p className="p-3">Nueva tarea publicada.</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
