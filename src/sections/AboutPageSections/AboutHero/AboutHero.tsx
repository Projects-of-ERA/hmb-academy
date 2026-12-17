import './AboutHero.css';

export function AboutHero() {
  return (
    <section className="about-hero" id="about-hero">
      <div className="about-hero-container mx-auto w-full px-4 lg:px-10">
        <h1 className="about-hero-title">
          <span>About</span>
          <span>The</span>
          <span>Project</span>
        </h1>

        <div className="about-hero-info">
          <h2 className="about-hero-info-title">Who We Are</h2>

          <div className="about-hero-info-text">
            <p>
              HMB Academies is a network of training academies for medieval battles. Each academy is
              a place to learn and grow as a fighter in armour, following a{' '}
              <strong>shared training system</strong> and guided by{' '}
              <strong>experienced veterans</strong> of medieval battles with a solid fighting
              background and dozens of tournaments behind them.
            </p>

            <p>
              The academy model has been developing since 2018 and today counts{' '}
              <strong>more than 30 academies</strong> around the world. In 2026 the project came to
              Western Europe, where four academies are already open, with more on the way.
            </p>
          </div>
        </div>

        <p className="about-hero-slogan">
          HMB Academies is a network
          <span>of training academies for medieval</span>
          <span>battles.</span>
        </p>
      </div>
    </section>
  );
}
