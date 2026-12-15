import { TooltipProvider } from '@/components/ui/tooltip'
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
  { id: 'microinteracciones', title: '4. Microinteracciones y transiciones', lead: 'Motion con reducedMotion="user"; solo opacity y transform.', demo: <MicroDemo /> },
]

export default function App() {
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

        <main id="contenido" className="space-y-12">
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-6 space-y-4">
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

        <footer className="mt-16 border-t pt-4 text-xs text-muted-foreground">
          AcademiaTec es un caso simulado exclusivamente con fines formativos. ISTCGE · Desarrollo Web con Enfoque en UX.
        </footer>
      </div>
    </TooltipProvider>
  )
}
