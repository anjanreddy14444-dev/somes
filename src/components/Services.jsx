import './Services.css';

const SERVICES = [
  {
    tag: 'Office of multiple\ninterest content',
    title: 'Colaborative & partnership',
  },
  {
    tag: 'The hanger US Air force\ndigital experimental',
    title: 'We talk about our weight',
  },
  {
    tag: 'Delta faucet content,\nsocial, digital',
    title: 'Piloting digital confidence',
  },
];

export default function Services() {
  return (
    <section className="svc" id="services">
      <div className="svc__inner">

        {/* Heading block */}
        <div className="svc__head">
          <h2 className="svc__h2">
            What we{' '}
            <span className="svc__can">can</span>
            <br />
            offer you!
          </h2>

          {/* Red squiggle - top right of heading */}
          <svg className="svc__squiggle" viewBox="0 0 260 130" fill="none"
               xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M10 90 C 60 20, 100 110, 150 60 C 190 20, 220 100, 255 50"
              stroke="#f05454" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Service rows */}
        <ul className="svc__list">
          {SERVICES.map((s, i) => (
            <li key={i} className="svc__item">
              <span className="svc__tag">{s.tag}</span>
              <a href="#" className="svc__link">
                <span className="svc__title">{s.title}</span>
                <span className="svc__arrow">&#8594;</span>
              </a>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
