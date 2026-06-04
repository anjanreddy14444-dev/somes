import './Hero.css';

/* Exact avatar positions matching Figma screenshot */
const AVATARS = [
  {
    src: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=140&h=140&fit=crop&crop=face',
    w: 105, cls: 'av av--bottom-left',
    alt: 'Man with hat',
  },
  {
    src: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=120&h=120&fit=crop&crop=face',
    w: 88, cls: 'av av--mid-left',
    alt: 'Man smiling',
  },
  {
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=110&h=110&fit=crop&crop=face',
    w: 96, cls: 'av av--mid-center-left',
    alt: 'Man portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
    w: 80, cls: 'av av--center',
    alt: 'Man looking away',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    w: 88, cls: 'av av--mid-center-right',
    alt: 'Man smiling 2',
  },
  {
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=110&h=110&fit=crop&crop=face',
    w: 104, cls: 'av av--right',
    alt: 'Woman smiling',
  },
];

export default function Hero() {
  return (
    <section className="hero" id="home">

      {/* Left coral bracket / squiggle shape */}
      <svg className="hero__bracket" viewBox="0 0 60 120" fill="none" aria-hidden="true">
        <path d="M50 10 Q 10 30, 15 60 Q 20 90, 50 110"
          stroke="#f07c7c" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </svg>

      {/* Right purple teardrop */}
      <div className="hero__drop" aria-hidden="true" />

      <div className="hero__inner">
        {/* ── TITLE ── */}
        <h1 className="hero__title">
          The <span className="hl hl--ul-yellow">thinkers</span> and
          <br />
          doers were <span className="hl hl--pill-pink">changing</span>
          <br />
          the <span className="hl hl--pill-green">status</span> Quo with
        </h1>

        {/* ── SUBTITLE ── */}
        <p className="hero__sub">
          We are a team of strategists, designers communicators, researchers. Togeather,
          <br className="hero__br" />
          we belive that progress only hghappens when you refuse to play things safe.
        </p>

        {/* ── AVATAR CLUSTER ── */}
        <div className="hero__avatars" aria-label="Team members">
          {AVATARS.map((av, i) => (
            <div key={i} className={av.cls} style={{ width: av.w, height: av.w }}>
              <img src={av.src} alt={av.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
