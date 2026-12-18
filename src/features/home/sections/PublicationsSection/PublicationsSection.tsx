/**
 * Research papers, conference papers and theses.
 *
 * @module features/home/sections/PublicationsSection
 */
import { Section, SectionHeading } from '@/components/ui';
import { PUBLICATION_GROUP_ORDER, publications } from '@/content';
import { groupPublications } from '@/lib/publications';
import { PublicationItem } from '../PublicationItem';

/**
 * Publications from `assets/references.bib`, grouped by kind (journal,
 * conference, thesis) and listed newest first. Has the id `publications`.
 *
 * @remarks
 * Renders nothing if the bibliography is empty.
 *
 * @category Home
 */
export function PublicationsSection() {
  const groups = groupPublications(publications, PUBLICATION_GROUP_ORDER);
  if (groups.length === 0) return null;

  return (
    <Section id="publications" labelledBy="publications-heading">
      <SectionHeading
        id="publications-heading"
        title="Publications"
        description="Research papers, conference papers and my thesis on well cementing simulation, with the Complex Fluids Group at UBC."
      />
      <div className="grid gap-12">
        {groups.map((group) => (
          <section key={group.kind} aria-labelledby={`publications-${group.kind}`}>
            <h3
              id={`publications-${group.kind}`}
              className="mt-0 mb-2 border-b border-line pb-3 text-[19px] font-bold"
            >
              {group.title}
            </h3>
            <ol className="m-0 list-none p-0">
              {group.items.map((publication) => (
                <PublicationItem key={publication.id} publication={publication} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </Section>
  );
}
