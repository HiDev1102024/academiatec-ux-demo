import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { InfoHint } from '@/components/InfoHint'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { FaqDemo } from '@/demos/FaqDemo'
import { MicroDemo } from '@/demos/MicroDemo'
import { NavigationDemo } from '@/demos/NavigationDemo'
import { TermsDialogDemo } from '@/demos/TermsDialogDemo'
import { TooltipDemo } from '@/demos/TooltipDemo'

const SECTIONS = [
  { id: 'navegacion', title: '1. Navegación', lead: 'Menú adaptable, migas de pan y búsqueda con sugerencias.', demo: <NavigationDemo /> },
  { id: 'tooltips', title: '2. Tooltips: interfaz limpia, ayuda bajo demanda', lead: 'Quien es nuevo encuentra la ayuda; quien ya conoce la plataforma no ve ruido.', demo: <TooltipDemo /> },
  { id: 'acordeon', title: '3. Acordeón: preguntas frecuentes', lead: 'Contenido largo que la persona revisa por partes.', demo: <FaqDemo /> },
  { id: 'modal', title: '3b. Modal: solo cuando hay que detenerse y decidir', lead: 'Escape cierra, el foco queda adentro y vuelve al botón al cerrar.', demo: <TermsDialogDemo /> },
  {
    id: 'microinteracciones',
    title: '4. Microinteracciones y transiciones',
    lead: (
      <>
        Motion usa <code>reducedMotion="user"</code> para respetar la preferencia del sistema.{' '}
        <InfoHint label="Motion, movimiento reducido y DevTools" mode="popover">
          <div className="space-y-3">
            <p className="font-medium">Atajos de teclado</p>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Abrir DevTools (Windows/Linux)</p>
              <div className="flex flex-wrap items-center gap-1">
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">F12</kbd>
                <span>o</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Ctrl</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Shift</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">I</kbd>
              </div>
              <p className="text-xs text-muted-foreground">Mac</p>
              <div className="flex flex-wrap items-center gap-1">
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Cmd</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Option</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">I</kbd>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Abrir Rendering</p>
              <div className="flex flex-wrap items-center gap-1">
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Ctrl</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Shift</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">P</kbd>
                <span className="text-xs">/</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Cmd</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">Shift</kbd>
                <span>+</span>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-xs">P</kbd>
              </div>
              <p className="text-xs text-muted-foreground">
                Busca “Show Rendering” y emula <code>prefers-reduced-motion</code> como <code>reduce</code> o{' '}
                <code>no-preference</code>. Activa Paint flashing para comparar repintados.
              </p>
            </div>
          </div>
        </InfoHint>
      </>
    ),
    demo: <MicroDemo />,
  },
]

export default function App() {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0)

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportCenter = window.innerHeight / 2
      const visibleIndex = SECTIONS.findIndex((section) => {
        const element = document.getElementById(section.id)
        if (!element) return false
        const { top, bottom } = element.getBoundingClientRect()
        return top <= viewportCenter && bottom > viewportCenter
      })

      if (visibleIndex !== -1) setActiveSectionIndex(visibleIndex)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  const goToSection = (index: number) => {
    document.getElementById(SECTIONS[index].id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <TooltipProvider>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <header className="mb-8 space-y-2">
          <p className="text-sm font-medium text-primary">DSOF-P3-02 · Unidad 2 · Semana 3</p>
          <h1 className="text-3xl font-bold tracking-tight">AcademiaTec En Línea</h1>
          <p className="text-muted-foreground">Componentes accesibles con React, shadcn/ui (Radix) y Motion.</p>
          <nav aria-label="Secciones de la demo">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-primary underline-offset-4 hover:underline">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="contenido">
          {SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="flex min-h-svh scroll-mt-0 flex-col justify-center space-y-4 py-10 pb-24"
            >
              <div className="space-y-1">
                <h2 id={`${section.id}-title`} className="text-xl font-semibold">
                  {section.title}
                </h2>
                <p className="text-sm text-muted-foreground">{section.lead}</p>
              </div>
              {section.demo}
            </section>
          ))}
        </main>

        <nav
          aria-label="Navegación de presentación"
          className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-4 border-t bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur"
        >
          <Button
            variant="outline"
            disabled={activeSectionIndex === 0}
            onClick={() => goToSection(activeSectionIndex - 1)}
          >
            <ChevronLeft aria-hidden="true" />
            Anterior
          </Button>
          <span aria-live="polite" aria-atomic="true" className="min-w-20 text-center text-sm text-muted-foreground">
            {activeSectionIndex + 1} / {SECTIONS.length}
          </span>
          <Button
            disabled={activeSectionIndex === SECTIONS.length - 1}
            onClick={() => goToSection(activeSectionIndex + 1)}
          >
            Siguiente
            <ChevronRight aria-hidden="true" />
          </Button>
        </nav>

        <footer className="mt-16 border-t pt-4 text-xs text-muted-foreground">
          AcademiaTec es un caso simulado exclusivamente con fines formativos. ISTCGE · Desarrollo Web con Enfoque en UX.
        </footer>
      </div>
    </TooltipProvider>
  )
}
