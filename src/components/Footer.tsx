export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" aria-label="NipponBashi home">
              Nippon<span>Bashi</span>
              <span className="footer-brand-dot" />
            </a>
            <p>
              A language. A connection. A new beginning.
              <br />
              Your bridge from Nepal to Japan.
            </p>
            <span className="footer-jp" lang="ja">
              あなたの未来へ、一歩ずつ。
            </span>
          </div>
          <div className="footer-col">
            <h3>Start exploring</h3>
            <a href="#philosophy">About NipponBashi</a>
            <a href="#courses">Japanese courses</a>
            <a href="#pathways">Japan pathways</a>
            <a href="#method">Our approach</a>
          </div>
          <div className="footer-col">
            <h3>We’re here to help</h3>
            <a href="#schedule">Class availability</a>
            <a href="#faq">Common questions</a>
            <a href="#contact">Make an enquiry</a>
            <a href="mailto:nipponbashi05@gmail.com">Email our team</a>
          </div>
          <div className="footer-col">
            <h3>Find us in Bhaktapur</h3>
            <p>
              Pandubazaar, Suryabinayak
              <br />
              Near Everest Bank
            </p>
            <a href="tel:+97715708096">01-5708096</a>
            <a href="tel:+9779841113804">9841113804</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} NipponBashi Japanese Language
            Institute.
          </span>
          <a href="#top">Back to top</a>
          <span>
            NEPAL <span className="footer-dot">·</span> JAPAN
          </span>
        </div>
      </div>
    </footer>
  );
}
