/**
 * Picks the right logo for a social network.
 *
 * @module components/icons/SocialIcon
 */
import type { SocialLink } from '@/types';
import { GitHubIcon } from '../GitHubIcon';
import { LinkedInIcon } from '../LinkedInIcon';
import type { IconProps } from '../icon.types';

/**
 * Props for {@link SocialIcon}.
 *
 * @category Icons
 */
export interface SocialIconProps extends IconProps {
  /** Which network's logo to show. */
  network: SocialLink['network'];
}

/** Maps each network to its icon component. Add new networks here. */
const ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
} satisfies Record<SocialLink['network'], (props: IconProps) => unknown>;

/**
 * Renders the logo for the given network.
 *
 * @example
 * ```tsx
 * <SocialIcon network="github" className="size-5" />
 * ```
 *
 * @category Icons
 */
export function SocialIcon({ network, className }: SocialIconProps) {
  const Icon = ICONS[network];
  return <Icon className={className} />;
}
