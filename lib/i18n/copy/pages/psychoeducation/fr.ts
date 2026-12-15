import type { PsychoeducationGuide, PsychoeducationSlug } from './types';
import { guidesPartA } from './fr-part-a';
import { guidesMidFr } from './fr-mid-guides';
import { guidesSleepMapFr } from './fr-sleep-map';
import { guidesPartB } from './fr-part-b';

/**
 * Copy FR de las 20 guías `/recursos/[slug]`.
 * Fuentes parciales: fr-part-a, fr-mid-guides, fr-sleep-map, fr-part-b.
 */
const guides: Record<PsychoeducationSlug, PsychoeducationGuide> = {
  ...(guidesPartA as Record<string, PsychoeducationGuide>),
  ...(guidesMidFr as Record<string, PsychoeducationGuide>),
  ...(guidesSleepMapFr as Record<string, PsychoeducationGuide>),
  ...(guidesPartB as Record<string, PsychoeducationGuide>),
} as Record<PsychoeducationSlug, PsychoeducationGuide>;

export function getPsychoeducationGuidesFr(): Record<PsychoeducationSlug, PsychoeducationGuide> {
  return guides;
}

export function getPsychoeducationGuideFr(slug: string): PsychoeducationGuide | undefined {
  return guides[slug as PsychoeducationSlug];
}
