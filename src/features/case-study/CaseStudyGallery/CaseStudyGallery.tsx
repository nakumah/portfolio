/**
 * Screenshot grid at the bottom of a case study.
 *
 * @module features/case-study/CaseStudyGallery
 */
import { Placeholder } from '@/components/ui';
import type { ProjectImage } from '@/types';

/**
 * Props for {@link CaseStudyGallery}.
 *
 * @category Case study
 */
export interface CaseStudyGalleryProps {
  /** Images to show. */
  images?: ProjectImage[];
  /** Reminder shown in development when there are no images. */
  hint: string;
}

/**
 * Up to three columns of screenshots with optional captions.
 *
 * @category Case study
 */
export function CaseStudyGallery({ images, hint }: CaseStudyGalleryProps) {
  if (!images?.length) return <Placeholder hint={hint} />;
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-3 p-0">
      {images.map((image) => (
        <li key={image.src}>
          <figure className="m-0">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-line object-cover"
            />
            {image.caption && (
              <figcaption className="mt-1.5 text-[13px] text-muted">{image.caption}</figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}
