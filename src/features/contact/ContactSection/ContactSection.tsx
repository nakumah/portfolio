/**
 * The blue "get in touch" band at the bottom of every page.
 *
 * @module features/contact/ContactSection
 */
import { Download, Mail, Phone } from 'lucide-react';
import { SocialIcon } from '@/components/icons';
import { Container } from '@/components/ui';
import { profile } from '@/content';
import { ContactCard } from '../ContactCard';

/** Classes shared by the small icons inside the cards. */
const ICON = 'size-3.5';

/**
 * Email, phone, social profiles and a resume download, on the brand gradient.
 *
 * @remarks
 * Has the id `contact`, so `#contact` links from any page land here.
 * All values come from `src/content/profile.ts`.
 *
 * @category Contact
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-linear-to-r from-brand-light to-brand-deep py-[clamp(48px,7vw,96px)] text-white"
    >
      <Container>
        <h2
          id="contact-heading"
          className="m-0 text-[clamp(28px,3.4vw,40px)] font-extrabold text-white"
        >
          Let’s work together
        </h2>
        <p className="mt-3 mb-7 max-w-[36em] text-[#dbe4ff]">
          I’m open to software engineering roles, research software and interesting side projects.
          The quickest way to reach me is email.
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3.5">
          <ContactCard
            label="Email"
            value={profile.email}
            href={`mailto:${profile.email}`}
            icon={<Mail className={ICON} aria-hidden="true" />}
          />
          <ContactCard
            label="Phone"
            value={profile.phoneDisplay}
            href={`tel:${profile.phoneHref}`}
            icon={<Phone className={ICON} aria-hidden="true" />}
          />
          {profile.socials.map((social) => (
            <ContactCard
              key={social.network}
              label={social.label}
              value={social.handle}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              icon={<SocialIcon network={social.network} className={ICON} />}
            />
          ))}
          <ContactCard
            label="Resume"
            value="Download PDF"
            href={profile.resumePath}
            download={profile.resumeFileName}
            icon={<Download className={ICON} aria-hidden="true" />}
          />
        </div>
      </Container>
    </section>
  );
}
