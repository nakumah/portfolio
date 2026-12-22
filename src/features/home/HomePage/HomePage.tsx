/**
 * The `/` page.
 *
 * @module features/home/HomePage
 */
import { PageMeta } from '@/components/seo';
import { homeMeta } from '@/content';
import {
  EducationSection,
  ExperienceSection,
  HeroSection,
  PublicationsSection,
  SelectedWorkSection,
  SkillsSection,
  StatsBar,
} from '../sections';

/**
 * The single scrolling home page. Sections appear in this order; reorder the
 * JSX below to change it. The contact section is added by the site layout.
 *
 * @category Pages
 */
export function HomePage() {
  return (
    <>
      <PageMeta {...homeMeta} />
      <HeroSection />
      <StatsBar />
      <SelectedWorkSection />
      <ExperienceSection />
      <PublicationsSection />
      <SkillsSection />
      <EducationSection />
    </>
  );
}
