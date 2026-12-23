import './AboutFuture.css';

export function AboutFuture() {
  return (
    <section className="about-future" id="about-future">
      {/* TOP — SUPPORTED BY MAGNA CARTA */}
      <div className="about-future-support">
        <div className="about-future-support-content">
          <h2 className="about-future-title">
            Supported
            <span>By Magna Carta</span>
          </h2>

          <p className="about-future-slogan">
            From your first training to
            <span>international tournaments.</span>
          </p>

          <p className="about-future-description">
            HMB Academies are supported by Magna Carta, an international medieval battles community.
            Magna Carta helps the network grow, supports academies in organising their events, gives
            them media visibility and reserves slots at its tournaments for teams representing the
            academies. For academy fighters, this means{' '}
            <strong>a clear path from their first training to international competition.</strong>
          </p>
        </div>
      </div>

      {/* BOTTOM — WHERE WE ARE GOING */}
      <div className="about-future-bottom">
        <div className="about-future-goals">
          <div className="about-future-goals-content">
            <h2 className="about-future-title">Where We Are Going</h2>

            <p className="about-future-description">
              Our goal is to grow the network:{' '}
              <strong>more academies, more countries, more people in the sport.</strong> We want to
              raise a new generation of fighters and, above all, grow mass battles, the format that
              shows medieval battles at their most spectacular.
            </p>

            <p className="about-future-slogan">
              Building the future of medieval
              <span>battles, one academy at a time.</span>
            </p>
          </div>
        </div>

        <div className="about-future-image">
          <img
            src="/images/AboutPage/future/about-future.png"
            alt="Medieval combat helmets and armour"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
