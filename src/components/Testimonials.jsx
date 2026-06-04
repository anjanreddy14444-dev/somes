import { useState } from 'react';
import './Testimonials.css';

const REVIEWS = [
  {
    text: 'Elementum delivered the site with in the timeline as they requested. In the end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn\'t used, which have also proved to be easy to use and reliable.',
    name: 'James W.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
  },
  {
    text: 'Working with Elementum transformed our digital presence. Their team brought fresh thinking and delivered results beyond our expectations. Highly recommended for any brand looking to grow.',
    name: 'Sarah K.',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face',
  },
  {
    text: 'From strategy to execution, every detail was handled with professionalism. The Elementum team genuinely cares about outcomes, not just deliverables.',
    name: 'Michael T.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
];

/* Side avatars — left column (3) and right column (3), matching Figma exactly */
const LEFT_AVATARS = [
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', size: 52 },
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face', size: 44 },
  { src: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&h=80&fit=crop&crop=face', size: 50 },
];

const RIGHT_AVATARS = [
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face', size: 58 },
  { src: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=80&h=80&fit=crop&crop=face', size: 50 },
  { src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', size: 88 },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  return (
    <section className="testi">

      {/* Left column avatars */}
      <div className="testi__side testi__side--left">
        {LEFT_AVATARS.map((av, i) => (
          <div key={i} className="testi__av" style={{ width: av.size, height: av.size }}>
            <img src={av.src} alt="" />
          </div>
        ))}
      </div>

      {/* Center content */}
      <div className="testi__center">
        <h2 className="testi__h2">
          What our customer
          <br />says{' '}
          <span className="testi__ul">About Us</span>
        </h2>

        <div className="testi__card">
          {/* Open quote */}
          <span className="testi__q testi__q--open">&ldquo;</span>

          <p className="testi__text" key={idx}>
            {REVIEWS[idx].text}
          </p>

          {/* Close quote */}
          <span className="testi__q testi__q--close">&rdquo;</span>
        </div>

        {/* Dot nav */}
        <div className="testi__dots">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              className={`testi__dot ${i === idx ? 'testi__dot--on' : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Right column avatars */}
      <div className="testi__side testi__side--right">
        {RIGHT_AVATARS.map((av, i) => (
          <div key={i} className="testi__av" style={{ width: av.size, height: av.size }}>
            <img src={av.src} alt="" />
          </div>
        ))}
      </div>

    </section>
  );
}
