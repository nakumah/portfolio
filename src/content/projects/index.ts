/**
 * The list of all projects, in display order.
 *
 * @remarks
 * To add a project: create `<slug>.ts` in this folder (copy an existing one),
 * import it below and add it to the array. Order here is the order on the site.
 *
 * @module content/projects
 */
import type { Project } from '@/types';
import { wellCementing } from './well-cementing';
import { liveWallpaper } from './live-wallpaper';
import { parallelAlgoViz } from './parallel-algo-viz';
import { meshTool } from './mesh-tool';
import { webCrawler } from './web-crawler';
import { nlTranslator } from './nl-translator';
import { jokeTeller } from './joke-teller';
import { fileExplorer3d } from './file-explorer-3d';
import { spotifyRecommender } from './spotify-recommender';
import { chipTracker } from './chip-tracker';
import { nimoCare } from './nimo-care';

/**
 * Every project, in the order they appear on the site.
 *
 * @category Content
 */
export const projects: Project[] = [
  wellCementing,
  liveWallpaper,
  parallelAlgoViz,
  meshTool,
  webCrawler,
  nlTranslator,
  jokeTeller,
  fileExplorer3d,
  spotifyRecommender,
  chipTracker,
  nimoCare,
];
