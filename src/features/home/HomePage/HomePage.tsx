/**
 * The `/` page.
 *
 * @module features/home/HomePage
 */
import { PageMeta } from '@/components/seo';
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
      <PageMeta description="Ndeh Akumah, software engineer in Vancouver, BC. Engineering software, data integration systems, REST APIs and 3D tools." />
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
