import { memo } from 'react'
import type { DiagramId, Language } from '../../types.ts'
import {
  CapacitorsCircuitDiagram,
  MagneticForceDiagram,
  ResistorsCircuitDiagram,
} from './ElectroDiagrams.tsx'
import {
  CircularMotionDiagram,
  InclinedPlaneDiagram,
  OscillationPhasesDiagram,
  ProjectileDiagram,
} from './MechanicsDiagrams.tsx'
import { IsoProcessesDiagram, ThinLensDiagram } from './ThermoOpticsDiagrams.tsx'

interface PhysicsDiagramProps {
  readonly id: DiagramId
  readonly lang: Language
}

export const PhysicsDiagram = memo(function PhysicsDiagram({ id, lang }: PhysicsDiagramProps) {
  switch (id) {
    case 'inclined-plane':
      return <InclinedPlaneDiagram lang={lang} />
    case 'projectile':
      return <ProjectileDiagram lang={lang} />
    case 'circular-motion':
      return <CircularMotionDiagram lang={lang} />
    case 'oscillation-phases':
      return <OscillationPhasesDiagram lang={lang} />
    case 'isoprocesses':
      return <IsoProcessesDiagram lang={lang} />
    case 'thin-lens':
      return <ThinLensDiagram lang={lang} />
    case 'resistors-circuit':
      return <ResistorsCircuitDiagram lang={lang} />
    case 'capacitors-circuit':
      return <CapacitorsCircuitDiagram lang={lang} />
    case 'magnetic-force':
      return <MagneticForceDiagram lang={lang} />
  }
})
