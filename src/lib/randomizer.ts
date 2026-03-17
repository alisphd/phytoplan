import { LayoutUnit, Treatment } from '../types';
import { v4 as uuidv4 } from 'uuid';

export function randomizeCRD(treatments: Treatment[], replications: number): LayoutUnit[] {
  const units: LayoutUnit[] = [];
  const pool: string[] = [];

  treatments.forEach((t) => {
    for (let i = 0; i < replications; i++) {
      pool.push(t.id);
    }
  });

  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  pool.forEach((tId, index) => {
    units.push({
      id: uuidv4(),
      unitLabel: `Unit ${index + 1}`,
      assignedTreatmentId: tId,
    });
  });

  return units;
}

export function randomizeRCBD(treatments: Treatment[], blocks: number): LayoutUnit[] {
  const units: LayoutUnit[] = [];
  
  for (let b = 1; b <= blocks; b++) {
    const blockPool = treatments.map(t => t.id);
    
    // Fisher-Yates shuffle within block
    for (let i = blockPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [blockPool[i], blockPool[j]] = [blockPool[j], blockPool[i]];
    }

    blockPool.forEach((tId, index) => {
      units.push({
        id: uuidv4(),
        blockId: `Block ${b}`,
        unitLabel: `Plot ${b}-${index + 1}`,
        assignedTreatmentId: tId,
      });
    });
  }

  return units;
}
