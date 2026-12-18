/**
 * Registry of project illustrations, keyed by {@link ArtMotif}.
 *
 * @remarks
 * To add a motif: create `<Name>Motif.tsx` here, add its key to the
 * `ArtMotif` type in `src/types/project.types.ts`, and register it below.
 * TypeScript will flag a missing entry.
 *
 * @module components/illustrations/ProjectArt/motifs
 */
import type { ComponentType } from 'react';
import type { ArtMotif } from '@/types';
import { WellboreMotif } from './WellboreMotif';
import { WavesMotif } from './WavesMotif';
import { BarsMotif } from './BarsMotif';
import { MeshMotif } from './MeshMotif';
import { GraphMotif } from './GraphMotif';
import { CodeMotif } from './CodeMotif';
import { ChatMotif } from './ChatMotif';
import { CubesMotif } from './CubesMotif';
import { MusicMotif } from './MusicMotif';
import { ChartMotif } from './ChartMotif';

/**
 * Maps every {@link ArtMotif} to the component that draws it.
 *
 * @category Illustrations
 */
export const MOTIFS: Record<ArtMotif, ComponentType> = {
  wellbore: WellboreMotif,
  waves: WavesMotif,
  bars: BarsMotif,
  mesh: MeshMotif,
  graph: GraphMotif,
  code: CodeMotif,
  chat: ChatMotif,
  cubes: CubesMotif,
  music: MusicMotif,
  chart: ChartMotif,
};
