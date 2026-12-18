import './HMBSafety.css';

export function HMBSafety() {
  return (
    <section className="hmb-safety" id="hmb-safety">
      <div className="hmb-safety-container">
        {/* LEFT IMAGE */}
        <div className="hmb-safety-image-left">
          <img
            src="/images/WhatIsHMBPage/safety/safety-left.png"
            alt="HMB fighter wearing protective training equipment"
            loading="lazy"
          />
        </div>

        {/* CONTENT */}
        <div className="hmb-safety-content">
          <h2 className="hmb-safety-title">Safety</h2>

          <p className="hmb-safety-description">
            For all its intensity, HMB has clear rules designed to protect fighters. Thrusts and
            strikes to the back of the head, neck, groin and back of the knee are forbidden, armour
            and weapons are inspected before each fight, and referees stop the bout as soon as a
            fighter is at risk.
          </p>

          <p className="hmb-safety-slogan">
            Beginners don't start in steel: they first train in soft gear with padded weapons and
            move to armour step by step.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hmb-safety-image-right">
          <img
            src="/images/WhatIsHMBPage/safety/safety-right.png"
            alt="Two HMB fighters practising with padded weapons"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
