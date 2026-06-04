import './Footer.css';

const COL1 = ['Home', 'Studio', 'Service', 'Blog'];
const COL2 = ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'];
const COL3 = ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft__inner">

        <div className="ft__rule" />

        <div className="ft__grid">

          {/* Company */}
          <div className="ft__col">
            <h4 className="ft__head">Company</h4>
            <ul className="ft__links">
              {COL1.map(l => <li key={l}><a href="#" className="ft__lnk">{l}</a></li>)}
            </ul>
          </div>

          {/* Terms & Policies */}
          <div className="ft__col">
            <h4 className="ft__head">Terms &amp; Policies</h4>
            <ul className="ft__links">
              {COL2.map(l => <li key={l}><a href="#" className="ft__lnk">{l}</a></li>)}
            </ul>
          </div>

          {/* Follow Us */}
          <div className="ft__col">
            <h4 className="ft__head">Follow Us</h4>
            <ul className="ft__links">
              {COL3.map(l => <li key={l}><a href="#" className="ft__lnk">{l}</a></li>)}
            </ul>
          </div>

          {/* Contact info */}
          <div className="ft__col">
            <h4 className="ft__head">Terms &amp; Policies</h4>
            <address className="ft__addr">
              <p>1498w Fluton sts, STE<br />2D Chicago, IL 63867.</p>
              <p>(123) 456789000</p>
              <p><a href="mailto:info@elementum.com" className="ft__lnk">info@elementum.com</a></p>
            </address>
          </div>

        </div>

        <p className="ft__copy">©2023 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}
