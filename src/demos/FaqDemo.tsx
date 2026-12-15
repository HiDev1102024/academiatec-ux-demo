import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const FAQS = [
  {
    q: '¿Cuándo se abre la matrícula del próximo período?',
    a: 'La matrícula se abre dos semanas antes del inicio de clases. Recibirá un aviso en su correo institucional.',
  },
  {
    q: '¿Puedo cambiar de asignatura después de matricularme?',
    a: 'Sí, durante la primera semana del período, desde la opción “Mis cursos”.',
  },
  {
    q: '¿Qué hago si no puedo subir mi tarea a Moodle?',
    a: 'Guarde una captura del error y escriba al soporte antes de la fecha de cierre para que quede registro.',
  },
  {
    q: '¿Las tutorías en vivo son obligatorias?',
    a: 'No. Son opcionales y quedan grabadas en el aula virtual.',
  },
]

// Chapter 3: accordion. Progressive disclosure for long content the user scans.
export function FaqDemo() {
  return (
    <div className="rounded-lg border bg-card px-4">
      <Accordion type="single" collapsible>
        {FAQS.map((faq, index) => (
          <AccordionItem key={faq.q} value={`faq-${index}`}>
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
