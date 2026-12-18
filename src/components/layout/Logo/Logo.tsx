/**
 * The brush-script "Akumah Ndeh" logo, linking home.
 *
 * @module components/layout/Logo
 */
import { Link } from 'react-router';

/**
 * Site logo in the header.
 *
 * @remarks
 * `logo.png` is a square image with a lot of transparent padding, so the
 * image is enlarged and shifted inside a clipped box to show only the
 * lettering. In dark mode the box gets a white background, because the black
 * "Akumah" lettering would disappear on a dark page.
 *
 * TODO: replace with a tightly cropped (or SVG) logo, plus a light version for dark mode.
 *
 * @category Layout
 */
export function Logo() {
  return (
    <Link
      to="/"
      aria-label="Ndeh Akumah, home"
      className="block h-[46px] w-[62px] shrink-0 overflow-hidden rounded-md dark:bg-white"
    >
      <img
        src="/logo.png"
        alt=""
        width={84}
        height={84}
        className="-mt-[19px] -ml-[10px] w-[84px] max-w-none"
      />
    </Link>
  );
}
