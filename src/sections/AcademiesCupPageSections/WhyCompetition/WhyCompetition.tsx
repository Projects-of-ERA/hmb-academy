import './WhyCompetition.css';

export function WhyCompetition() {
  return (
    <section className="why-competition" id="why-competition">
      <div className="why-competition-container">
        {/* LEFT CONTENT */}
        <div className="why-competition-content">
          <h2 className="why-competition-title">
            Why Competition
            <span>Matters</span>
          </h2>

          <div className="why-competition-text">
            <p>
              Training builds technique, strength and stamina, but a fighter only really grows when
              those skills are tested in competition. That’s where you learn to handle pressure,
              read an opponent you’ve never met and keep a clear head when things don’t go to plan.
            </p>

            <p>
              Fighting stronger and more experienced teams is a necessary part of that growth. But
              it’s just as important to compete against opponents at your own level, people who
              started around the same time as you and are going through the same stage. In those
              fights you can try what you’ve learned, make mistakes and win, instead of spending the
              whole bout trying to survive against a team with dozens of tournaments and many years
              behind them.
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="why-competition-image">
          <img
            src="/images/AcademiesCupPage/why-competition/competition.png"
            alt="HMB Academy fighters competing with padded weapons"
            loading="lazy"
          />

          <p className="why-competition-slogan">
            The HMB Academies Cup was
            <span>created to give fighters exactly</span>
            <span>that experience.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
