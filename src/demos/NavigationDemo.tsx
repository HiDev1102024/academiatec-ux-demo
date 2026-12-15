import { useId, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Search, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

const NAV_LINKS = ['Inicio', 'Mis cursos', 'Calendario', 'Mensajes']

const COURSES = [
  'Desarrollo Web con Enfoque en UX',
  'Diseño de Interfaces',
  'Bases de Datos I',
  'Programación Orientada a Objetos',
  'Redes y Comunicaciones',
  'Ética Profesional',
  'Inglés Técnico',
]

// Chapter 1: adaptive menu, breadcrumbs and search with suggestions.
export function NavigationDemo() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <header className="flex items-center justify-between gap-4 border-b px-4 py-3">
        <span className="font-semibold">AcademiaTec</span>

        {/* Desktop: links always visible */}
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV_LINKS.map((link, index) => (
              <li key={link}>
                <a
                  href="#"
                  aria-current={index === 1 ? 'page' : undefined}
                  className="rounded-md px-3 py-2 text-sm hover:bg-accent aria-[current=page]:font-semibold aria-[current=page]:text-primary"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile: the button says whether the menu is open (aria-expanded) and which element it controls */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </header>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id={menuId}
            aria-label="Principal"
            className="border-b md:hidden"
            // Only opacity and y (transform): no layout work while animating.
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <ul className="flex flex-col p-2">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <a href="#" className="block rounded-md px-3 py-2 text-sm hover:bg-accent">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="space-y-6 p-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Inicio</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Mis cursos</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Desarrollo Web con Enfoque en UX</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <CourseSearch />
      </div>
    </div>
  )
}

function CourseSearch() {
  const [query, setQuery] = useState('')
  const inputId = useId()
  const listId = useId()

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (term.length < 2) return []
    return COURSES.filter((course) => course.toLowerCase().includes(term))
  }, [query])

  const hasQuery = query.trim().length >= 2

  return (
    <div className="max-w-md space-y-2">
      <label htmlFor={inputId} className="text-sm font-medium">
        Buscar curso
      </label>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id={inputId}
          type="search"
          className="pl-9"
          placeholder="Ej.: diseño"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-describedby={`${inputId}-hint`}
          aria-controls={listId}
        />
      </div>
      <p id={`${inputId}-hint`} className="text-xs text-muted-foreground">
        Escriba al menos 2 letras.
      </p>

      {/* role="status" announces the result count without moving focus */}
      <p role="status" className="text-sm text-muted-foreground">
        {hasQuery ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}` : ''}
      </p>

      <ul id={listId} className="divide-y rounded-md border empty:hidden">
        {results.map((course) => (
          <li key={course}>
            <a href="#" className="block px-3 py-2 text-sm hover:bg-accent focus-visible:bg-accent">
              <Highlight text={course} term={query.trim()} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Highlight({ text, term }: { text: string; term: string }) {
  const start = text.toLowerCase().indexOf(term.toLowerCase())
  if (start < 0 || !term) return <>{text}</>
  const end = start + term.length
  return (
    <>
      {text.slice(0, start)}
      <mark className="rounded-sm bg-yellow-200 px-0.5 text-foreground">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  )
}
