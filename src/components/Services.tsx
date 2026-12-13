import { clinic } from "../data/clinic";

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title">What we do</h2>
        <ul className="services__list">
          {clinic.services.map((s) => (
            <li className="card" key={s.id}>
              <span className="card__icon" aria-hidden="true">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <p className="card__price">
             <span className="visually-hidden">Price: </span>
                {s.price}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
