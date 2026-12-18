/**
 * Skills, grouped by area.
 *
 * @module features/home/sections/SkillsSection
 */
import { Section, SectionHeading, TagList } from '@/components/ui';
import { skillGroups } from '@/content';

/**
 * One column per {@link types/skills!SkillGroup | SkillGroup}, each a heading and a wrap of tags,
 * on an off-white band.
 * Has the id `skills`.
 *
 * @category Home
 */
export function SkillsSection() {
  return (
    <Section id="skills" tone="tinted" labelledBy="skills-heading">
      <SectionHeading id="skills-heading" title="Skills" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-10 gap-y-7">
        {skillGroups.map((group) => (
          <div key={group.name}>
            <h3 className="mt-0 mb-3 text-base font-bold">{group.name}</h3>
            <TagList labels={group.skills} ariaLabel={group.name} />
          </div>
        ))}
      </div>
    </Section>
  );
}
