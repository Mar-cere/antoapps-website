import type { PsychoeducationGuide, PsychoeducationSlug } from './types';
import { guidesPartA } from './fr-part-a';
import { guidesPartB } from './fr-part-b';

/**
 * Copy FR de las 20 guías `/recursos/[slug]`.
 * Fuentes: fr-part-a (10) + fr-part-b (10).
 */
const guides: Record<PsychoeducationSlug, PsychoeducationGuide> = {
  ...(guidesPartA as Record<string, PsychoeducationGuide>),
  ...(guidesPartB as Record<string, PsychoeducationGuide>),
} as Record<PsychoeducationSlug, PsychoeducationGuide>;

export function getPsychoeducationGuidesFr(): Record<PsychoeducationSlug, PsychoeducationGuide> {
  return guides;
}

export function getPsychoeducationGuideFr(slug: string): PsychoeducationGuide | undefined {
  return guides[slug as PsychoeducationSlug];
}
