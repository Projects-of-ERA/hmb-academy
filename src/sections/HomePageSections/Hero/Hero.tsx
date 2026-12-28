import './Hero.css';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-content mx-auto w-full px-4 lg:px-12">
        <h1 className="hero-title">
          {/* DESKTOP */}
          <span className="hero-title-desktop">
            <span>Put on the</span>
            <span>
              <span className="hero-title-outline">Armour</span> and
            </span>
            <span>Test yourself</span>
          </span>

          {/* MOBILE */}
          <span className="hero-title-mobile">
            <span>Put on</span>
            <span>The Armour</span>
            <span>And test</span>
            <span>Yourself</span>
          </span>
        </h1>

        <a href="#about" className="hero-button">
          <span>Book Your Free First Training</span>

          <img src="/images/HomePage/hero/arrow-right.svg" alt="" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
