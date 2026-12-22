import { Link } from 'react-router-dom';

import './TakePart.css';

export function TakePart() {
  return (
    <section className="take-part" id="take-part">
      <div className="take-part-container mx-auto w-full px-4 lg:px-10">
        <div className="take-part-content">
          <h2 className="take-part-title">Take Part</h2>

          <p className="take-part-description">
            If your experience fits the Cup requirements, you can register as part of your academy
            team or individually through your club. Training at an HMB Academy? Talk to your coach
            about the next Cup. Not training yet? Your path to the lists can start with a free first
            training.
          </p>
        </div>

        <Link to="#" className="take-part-button">
          <span>Write To Us</span>

          <img src="/images/AcademiesCupPage/take-part/arrow-right.svg" alt="" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
