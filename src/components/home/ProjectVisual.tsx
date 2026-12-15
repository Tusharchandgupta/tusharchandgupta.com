import { useState } from 'react';
import { ArrowRight, Box, Maximize2, Workflow } from 'lucide-react';
import type { Project } from '../../types';

// Conceptual block diagrams of each project's workflow, independent of the example board layout.
const flows: Record<string, string[]> = {
  'tcg-pcb': ['KiCad schematic', 'Component placement', 'PCB routing'],
  'tcg-energy': ['Sensor readings', 'ESP32', 'Load & fault monitoring'],
  'tcg-ev': ['RFID card', 'Credential check', 'Charging control'],
  'tcg-balancer': ['AC readings', 'Phase comparison', 'Relay switching'],
  'tcg-crash': ['Vibration & rotation', 'Crash detection', 'Alert'],
  'tcg-lock': ['Keypad input', 'OTP check', 'Solenoid relay'],
};

interface Props {
  project: Project;
  enlarge?: () => void;
  lazy?: boolean;
}

export function ProjectVisual({ project, enlarge, lazy }: Props) {
  const [diagram, setDiagram] = useState(false);
  const flow = flows[project.id];

  return <div className="board-preview">
    {diagram ? <ol className="flow" aria-label={project.title + ' block diagram'}>
      {flow.map((step, i) => <li key={step}>
        {i > 0 && <ArrowRight aria-hidden size={16} />}
        <span>{step}</span>
      </li>)}
    </ol> : <>
      <img src={project.image} alt={enlarge ? project.title : ''} loading={lazy ? 'lazy' : 'eager'} />
      {enlarge && <button className="expand-image" onClick={enlarge} aria-label="Enlarge board"><Maximize2 size={18} /></button>}
    </>}
    {flow && <button className="view-mode" onClick={() => setDiagram(!diagram)}
      aria-label={(diagram ? 'Show board for ' : 'Show diagram for ') + project.title}>
      {diagram ? <><Box size={14} /> Board</> : <><Workflow size={14} /> Diagram</>}
    </button>}
  </div>;
}
