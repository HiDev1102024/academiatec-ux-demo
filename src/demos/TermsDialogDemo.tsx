import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

// Chapter 3: modal. Use it only when the user must stop and decide.
export function TermsDialogDemo() {
  const [accepted, setAccepted] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-lg border bg-card p-4">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Ver reglamento de tutorías</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reglamento de tutorías</DialogTitle>
            <DialogDescription>Léalo antes de reservar su primera tutoría.</DialogDescription>
          </DialogHeader>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <li>Las tutorías duran 30 minutos.</li>
            <li>Puede reservar hasta dos por semana.</li>
            <li>Si no puede asistir, cancele con al menos 2 horas de anticipación.</li>
          </ul>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button onClick={() => setAccepted(true)}>Acepto</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-muted-foreground">
        {accepted ? 'Reglamento aceptado.' : 'Aún no ha aceptado el reglamento.'}
      </p>
    </div>
  )
}
