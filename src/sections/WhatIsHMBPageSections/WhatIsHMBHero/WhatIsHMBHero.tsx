import './WhatIsHMBHero.css';

export function WhatIsHMBHero() {
  return (
    <section className="what-is-hmb-hero" id="what-is-hmb-hero">
      <div className="what-is-hmb-hero-container mx-auto w-full px-4 lg:px-10">
        <div className="what-is-hmb-hero-content">
          <h1 className="what-is-hmb-hero-title">
            <span className="what-is-hmb-hero-outline">What</span>
            <span>Is HMB</span>
          </h1>

          <p className="what-is-hmb-hero-description">
            HMB, or Historical Medieval Battle, is a <strong>full-contact sport</strong> in which
            fighters wear steel armour and fight with blunted steel weapons. The armour is built
            after real medieval originals, the blows are real, and so is the result:{' '}
            <strong>there is no script, no rehearsed moves and no agreed winner.</strong> Referees
            watch every bout, and the fighter or team that proves stronger, faster and more skilled
            on the day takes the victory.
          </p>
        </div>
      </div>
    </section>
  );
}
