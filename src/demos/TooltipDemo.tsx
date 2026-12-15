import { useId, useState } from 'react'
import { Download, Share2, Trash2 } from 'lucide-react'

import { InfoHint } from '@/components/InfoHint'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

// Chapter 2 (central): tooltips for a clean interface with help on demand.
export function TooltipDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <IconToolbar />
      <NoisyVsClean />
      <TouchHint />
      <DoAndDont />
    </div>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-lg border bg-card p-4">
      <h3 className="font-semibold">{title}</h3>
      {children}
    </section>
  )
}

// 2.1 Icon-only buttons: the tooltip shows the name, aria-label gives it to screen readers.
function IconToolbar() {
  const actions = [
    { label: 'Descargar material', icon: Download },
    { label: 'Compartir enlace', icon: Share2 },
    { label: 'Eliminar borrador', icon: Trash2 },
  ]
  return (
    <Card title="1. Botones solo con ícono">
      <div className="flex gap-2" role="toolbar" aria-label="Acciones del material">
        {actions.map(({ label, icon: Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label={label}>
                <Icon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Pase el ratón o use Tab: el nombre aparece al enfocar y se cierra con Escape.
      </p>
    </Card>
  )
}

// 2.2 Same settings, two designs: always-visible helper text vs. info icons on demand.
function NoisyVsClean() {
  const [clean, setClean] = useState(true)
  const switchId = useId()

  const settings = [
    {
      id: 'reminders',
      label: 'Recordatorios por correo',
      help: 'Le enviamos un correo 48 horas antes de cada fecha de entrega.',
    },
    {
      id: 'digest',
      label: 'Resumen semanal',
      help: 'Cada lunes recibe un resumen de las novedades de sus cursos.',
    },
    {
      id: 'forum',
      label: 'Avisos del foro',
      help: 'Le avisamos cuando alguien responde a un tema en el que usted participó.',
    },
  ]

  return (
    <Card title="2. Interfaz ruidosa vs. limpia">
      <div className="flex items-center gap-3 rounded-md bg-muted p-3">
        <Switch id={switchId} checked={clean} onCheckedChange={setClean} />
        <Label htmlFor={switchId}>{clean ? 'Versión limpia (ayuda bajo demanda)' : 'Versión ruidosa (todo el texto visible)'}</Label>
      </div>

      <ul className="space-y-3">
        {settings.map((setting) => (
          <li key={setting.id} className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium">{setting.label}</span>
                {clean && <InfoHint label={setting.label}>{setting.help}</InfoHint>}
              </div>
              {!clean && <p className="text-sm text-muted-foreground">{setting.help}</p>}
            </div>
            <Switch aria-label={setting.label} defaultChecked />
          </li>
        ))}
      </ul>
    </Card>
  )
}

// 2.3 Tooltips do not open on touch: on phones the same icon must open a Popover.
function TouchHint() {
  return (
    <Card title="3. En el celular: Popover, no Tooltip">
      <div className="flex items-center gap-1">
        <span className="text-sm font-medium">Créditos del período</span>
        <InfoHint label="los créditos del período" mode="popover">
          Son las horas académicas que suman las asignaturas en las que usted está inscrito este período.
        </InfoHint>
      </div>
      <p className="text-sm text-muted-foreground">
        Este ícono abre con un toque o con Enter, y se cierra con Escape o tocando fuera.
      </p>
    </Card>
  )
}

// 2.4 What must never hide in a tooltip: information required to complete the task.
function DoAndDont() {
  const goodId = useId()
  const badId = useId()
  return (
    <Card title="4. Lo esencial nunca va en un tooltip">
      <div className="space-y-2">
        <div className="flex items-center gap-1">
          <Label htmlFor={badId}>Teléfono</Label>
          <InfoHint label="el formato del teléfono">Formato: 10 dígitos, sin espacios.</InfoHint>
        </div>
        <Input id={badId} inputMode="tel" placeholder="0991234567" />
        <p className="text-xs font-medium text-destructive">Mal: el formato es obligatorio y quedó escondido.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor={goodId}>Teléfono</Label>
        <Input id={goodId} inputMode="tel" aria-describedby={`${goodId}-format`} placeholder="0991234567" />
        <p id={`${goodId}-format`} className="text-xs text-muted-foreground">
          10 dígitos, sin espacios.
        </p>
        <p className="text-xs font-medium text-success">Bien: el formato está siempre a la vista.</p>
      </div>
    </Card>
  )
}
