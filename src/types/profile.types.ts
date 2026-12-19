/**
 * Types describing the site owner: identity, summary and contact details.
 *
 * @module types/profile
 */

/**
 * A link to one of the owner's public profiles (GitHub, LinkedIn, ...).
 *
 * @category Content types
 */
export interface SocialLink {
  /** Which network the link points to. Picks the icon shown next to it. */
  network: 'github' | 'linkedin';
  /** Human-readable label, e.g. `"GitHub"`. */
  label: string;
  /** Full URL of the profile, including `https://`. */
  href: string;
  /** Short display form of the URL, e.g. `"github.com/ndeh"`. */
  handle: string;
}


/**
 * Profile image with source and alt text.
 *
 * @category Content types
 */
export interface ProfileImage {
  /** Path to the image, relative to the site root. */
  src: string;
  /** Alt text for the image. */
  alt: string;
  /** Caption for the image, shown below it. */
  caption?: string;
}

/**
 * Everything the site needs to know about its owner.
 *
 * @remarks
 * There is exactly one profile, defined in `src/content/profile.ts`.
 * Changing a value there updates every page that shows it.
 *
 * @category Content types
 */
export interface Profile {
  /** Full name, shown as the main heading on the home page. */
  name: string;
  /** Job title, e.g. `"Software engineer"`. */
  title: string;
  /** City and region, e.g. `"Vancouver, BC"`. */
  location: string;
  /** One or two sentences introducing the owner, shown in the hero. */
  summary: string;
  /** Public email address. */
  email: string;
  /** Phone number formatted for display, e.g. `"+1 (778) 957-6756"`. */
  phoneDisplay: string;
  /** Phone number in E.164 form for `tel:` links, e.g. `"+17789576756"`. */
  phoneHref: string;
  /** Path of the downloadable resume, relative to the site root. */
  resumePath: string;
  /** File name suggested to the browser when the resume is downloaded. */
  resumeFileName: string;
  /** Public profiles, in display order. */
  socials: SocialLink[];
  /** Image, typically a headshot, shown in the hero section. */
  image?: ProfileImage;
}
