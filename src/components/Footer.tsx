import { clinic } from "../data/clinic";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer__inner">
        <div>
          <h2>Visit us</h2>
          <p>{clinic.address}</p>
          <p>
            Call <a href={`tel:${clinic.phone.replace(/[^\d+]/g, "")}`}>{clinic.phone}</a>
          </p>
        </div>
        <div>
          <h2>Opening hours</h2>
          <dl className="hours">
            {clinic.hours.map((h) => (
              <div className="hours__row" key={h.days}>
                <dt>{h.days}</dt>
                <dd>{h.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="footer__note">
        Sample site for a fictional clinic. No real clinic data.
      </p>
    </footer>
  );
}
