import './HowCupWorks.css';

export function HowCupWorks() {
  return (
    <section className="how-cup-works" id="how-cup-works">
      <div className="how-cup-works-container">
        {/* TITLE */}
        <h2 className="how-cup-works-title">
          <span>How</span>
          <span>The Cup</span>
          <span className="how-cup-works-outline">Works</span>
        </h2>

        {/* IMAGE */}
        <div className="how-cup-works-image">
          <img
            src="/images/AcademiesCupPage/how-cup-works/cup.png"
            alt="HMB Academies Cup trophy"
            loading="lazy"
          />
        </div>

        {/* CONTENT */}
        <div className="how-cup-works-content">
          <p>
            The Cup is held at different academies across the network. Each edition brings together
            teams from all HMB Academies, and beginner fighters from other clubs are welcome too.
          </p>

          <p>To keep the competition fair, the Cup is open to fighters with limited experience:</p>

          <div className="how-cup-works-categories">
            <div className="how-cup-works-category">
              <img
                src="/images/AcademiesCupPage/how-cup-works/icon.svg"
                alt=""
                aria-hidden="true"
              />

              <div className="how-cup-works-category-content">
                <h3>Soft Categories:</h3>
                <p>up to one year of training</p>
              </div>
            </div>

            <div className="how-cup-works-category">
              <img
                src="/images/AcademiesCupPage/how-cup-works/icon.svg"
                alt=""
                aria-hidden="true"
              />

              <div className="how-cup-works-category-content">
                <h3>Steel Categories:</h3>
                <p>up to three years of training</p>
              </div>
            </div>
          </div>

          <p>
            Fighters compete in both individual and team categories. Duels are held with several
            weapon sets, and the main team format of the Cup is 3v3 buhurt, the classic first step
            into team battles, where every fighter’s role in the result is clearly visible.
          </p>
        </div>
      </div>
    </section>
  );
}
