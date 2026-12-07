import Link from "next/link";
import ParallaxImage from "./ParallaxImage";
import type { PageImage } from "@/lib/pageImages";

type Props = {
  crumb: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  image?: PageImage;
};

/**
 * Shared header for inner pages: a running crumb, a large Garamond title, a short lede.
 * With an image it becomes a dark photographic hero, like the homepage.
 */
export default function PageHeader({ crumb, title, lede, children, image }: Props) {
  return (
    <header className={`page-head${image ? " has-image" : ""}`}>
      {image && <ParallaxImage className="page-head-img" src={image.src} alt={image.alt} position={image.position} />}
      <div className="wrap page-head-inner">
        <p className="page-head-crumb label label-sm">
          <Link href="/">Kyrios</Link>
          <span aria-hidden>/</span>
          <span className="page-head-here">{crumb}</span>
        </p>
        <div className="page-head-grid">
          <h1 className="display t-1 page-head-title">{title}</h1>
          <div className="page-head-aside">
            {lede && <p className="lede">{lede}</p>}
            {children}
          </div>
        </div>
      </div>
      {image && (
        <a className="page-head-credit" href={`${image.credit.url}?utm_source=kyrios&utm_medium=referral`} target="_blank" rel="noreferrer">
          Photo: {image.credit.name} / Unsplash
        </a>
      )}
    </header>
  );
}
