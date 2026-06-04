import { useState } from 'react';
import './Newsletter.css';

export default function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <section className="nl" id="newsletter">

      {/* Red double-arrow decoration top-left of heading */}
      <svg className="nl__arrows" viewBox="0 0 90 70" fill="none"
           xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Left arrow */}
        <path d="M15 10 Q 5 35, 20 55" stroke="#d94f4f" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M20 55 L 12 46" stroke="#d94f4f" strokeWidth="2" strokeLinecap="round"/>
        <path d="M20 55 L 28 48" stroke="#d94f4f" strokeWidth="2" strokeLinecap="round"/>
        {/* Right arrow */}
        <path d="M45 5 Q 35 30, 50 50" stroke="#d94f4f" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M50 50 L 42 41" stroke="#d94f4f" strokeWidth="2" strokeLinecap="round"/>
        <path d="M50 50 L 58 43" stroke="#d94f4f" strokeWidth="2" strokeLinecap="round"/>
      </svg>

      {/* Purple teardrop — right side */}
      <div className="nl__drop" aria-hidden="true" />

      <div className="nl__body">
        <h2 className="nl__h2">
          Subscribe to
          <br />
          our newsletter
        </h2>
        <p className="nl__sub">To make your stay special and even more memorable</p>

        {done ? (
          <p className="nl__thanks">🎉 You're subscribed!</p>
        ) : (
          <button className="nl__btn" onClick={() => setDone(true)}>
            Subscribe Now
          </button>
        )}
      </div>

    </section>
  );
}
