import './WhoFightsHMB.css';

export function WhoFightsHMB() {
  return (
    <section className="who-fights-hmb" id="who-fights-hmb">
      <div className="who-fights-hmb-container">
        {/* IMAGE */}
        <div className="who-fights-hmb-image">
          <img
            src="/images/WhatIsHMBPage/who-fights/who-fights.png"
            alt="HMB fighters gathered at a medieval combat event"
            loading="lazy"
          />
        </div>

        {/* CONTENT */}
        <div className="who-fights-hmb-content">
          <h2 className="who-fights-hmb-title">
            <span className="who-fights-hmb-outline">Who Fights</span>
            <span>In HMB</span>
          </h2>

          <p className="who-fights-hmb-description">
            HMB brings together men and women of very different backgrounds: students and engineers,
            office workers and former athletes, people who have never tried a combat sport and
            veterans with decades in the lists. They fight hard, and when the bout is over, they
            shake hands.
          </p>

          <a href="#" className="who-fights-hmb-button">
            <span>Write To Us</span>
            <img src="/images/HomePage/hero/arrow-right.svg" alt="" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
