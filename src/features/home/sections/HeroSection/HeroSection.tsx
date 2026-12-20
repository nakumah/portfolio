/**
 * The first thing visitors see: name, introduction and the main actions.
 *
 * @module features/home/sections/HeroSection
 */
import { ArrowRight, Download } from 'lucide-react';
import { HeroArt } from '@/components/illustrations';
import { ButtonAnchor, ButtonLink, Container } from '@/components/ui';
import { profile } from '@/content';

/**
 * Two columns on wide screens (text left, {@link HeroArt} right), stacked on
 * phones. Includes "View my work", "Download resume" and direct contact links.
 *
 * @remarks
 * Has the id `about`, so `/#about` links here. The `<h1>` of the home page
 * lives here.
 *
 * @category Home
 */
export function HeroSection() {
  return (
    <section id="about" aria-labelledby="hero-heading">
      <Container className="grid items-center gap-[clamp(24px,5vw,64px)] py-[clamp(40px,6vw,80px)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div>
          <p className="mt-0 mb-3.5 font-semibold text-brand">
            {profile.title} · {profile.location}
          </p>
          <h1 id="hero-heading" className="m-0 text-[clamp(36px,5.2vw,56px)] font-extrabold">
            {profile.name}
          </h1>
          <p className="mt-5 mb-7 max-w-[34em] text-[clamp(17px,1.6vw,19px)] text-muted">
            {profile.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/#work" variant="primary">
              View my work <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonAnchor href={profile.resumePath} download={profile.resumeFileName}>
              <Download className="size-4" aria-hidden="true" /> Download resume
            </ButtonAnchor>
          </div>

          <ul className="mt-6 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0 text-[15px]">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="border-b border-line text-ink no-underline"
              >
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${profile.phoneHref}`}
                className="border-b border-line text-ink no-underline"
              >
                {profile.phoneDisplay}
              </a>
            </li>
            {profile.socials.map((social) => (
              <li key={social.network}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border-b border-line text-ink no-underline"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="aspect-[7/5] overflow-hidden rounded-[20px] bg-cream md:aspect-[7/6]">
          {profile.image ? (
            <img
              src={profile.image.src}
              alt={profile.image.alt}
              className="w-full h-full object-cover"
            />
          ) : (
            <HeroArt />
          )}
        </div>
      </Container>
    </section>
  );
}
