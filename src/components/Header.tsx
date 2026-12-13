import { clinic } from "../data/clinic";

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#top" aria-label={`${clinic.name} home`}>
          <span className="brand__paw" aria-hidden="true">🐾</span>
          <span className="brand__name">PawPals</span>
        </a>
        <a className="btn btn--small" href={clinic.bookingHref}>
          {clinic.ctaLabel}
        </a>
      </div>
    </header>
  );
}
