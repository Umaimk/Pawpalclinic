import { clinic } from "../data/clinic";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">{clinic.name}</p>
          <h1>{clinic.tagline}</h1>
          <p className="hero__subtitle">{clinic.subtitle}</p>
          <div className="hero__actions">
            <a className="btn btn--large" href={clinic.bookingHref}>
              {clinic.ctaLabel}
            </a>
            <a className="btn btn--ghost btn--large" href="#services">
              Our services
            </a>
          </div>
        </div>
        <div className="hero__media">
          <img
            src="/hero.svg"
            alt="Illustration of a friendly dog and cat sitting together"
            width={480}
            height={400}
          />
        </div>
      </div>
    </section>
  );
}
