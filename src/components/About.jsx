import './About.css';

export default function About() {
  return (
    <section className="about" id="studio">

      {/* ── ROW 1: text left | image right ── */}
      <div className="about__row about__row--a">

        {/* Pink radial glow behind this row */}
        <div className="about__glow" aria-hidden="true" />

        <div className="about__text">
          <h2 className="about__h2">
            <span className="about__ul-yellow">Tomorrow</span> should
            <br />be better than{' '}
            <span className="about__ul-green">today</span>
          </h2>
          <p className="about__body">
            We are a team of strategists, designers communicators, researchers.
            Togeather, we belive that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#services" className="about__more">
            Read more <span className="about__dash" />
          </a>
        </div>

        <div className="about__img-col about__img-col--right">
          {/* Red triangle top-right of circle */}
          <div className="about__tri about__tri--top" aria-hidden="true" />
          <div className="about__circle">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=560&h=560&fit=crop"
              alt="Business meeting"
            />
          </div>
        </div>
      </div>

      {/* ── Connecting red squiggle line ── */}
      <svg className="about__squiggle" viewBox="0 0 900 220" fill="none"
           xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M 0 80 C 120 80, 160 160, 280 140 C 400 120, 440 40, 560 60 C 680 80, 720 160, 840 140 C 870 136, 890 130, 900 126"
          stroke="#f05454" strokeWidth="2.2" fill="none" strokeLinecap="round"
        />
      </svg>

      {/* ── ROW 2: image left | text right ── */}
      <div className="about__row about__row--b">

        <div className="about__img-col about__img-col--left">
          {/* Two red triangles */}
          <div className="about__tri about__tri--big" aria-hidden="true" />
          <div className="about__tri about__tri--small" aria-hidden="true" />
          <div className="about__circle">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=560&h=560&fit=crop"
              alt="Team working on laptops"
            />
          </div>
        </div>

        <div className="about__text">
          <h2 className="about__h2">
            <span className="about__box-green">See how we can</span>
            <br />help you{' '}
            <span className="about__ul-yellow2">progress</span>
          </h2>
          <p className="about__body">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#services" className="about__more">
            Read more <span className="about__dash" />
          </a>
        </div>
      </div>

    </section>
  );
}
