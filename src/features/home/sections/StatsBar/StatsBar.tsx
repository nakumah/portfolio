/**
 * Row of headline numbers under the hero.
 *
 * @module features/home/sections/StatsBar
 */
import { Container } from '@/components/ui';
import { stats } from '@/content';

/**
 * Shows each {@link types/stats!Stat | Stat} as a large blue figure with a label. Four columns
 * on wide screens, two on phones.
 *
 * @category Home
 */
export function StatsBar() {
  return (
    <Container>
      <dl className="m-0 grid grid-cols-2 border-y border-line sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse px-1 py-[22px]">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="m-0 font-display text-[clamp(28px,3.4vw,40px)] leading-none font-extrabold text-brand">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
