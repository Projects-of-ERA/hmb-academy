import './AboutMission.css';

export function AboutMission() {
  return (
    <section className="about-mission" id="about-mission">
      {/* FIRST PART */}
      <div className="about-mission-row">
        <div className="about-mission-image">
          <img
            src="/images/AboutPage/mission/why-exist.png"
            alt="HMB fighters training in an academy"
            loading="lazy"
          />

          <p className="about-mission-slogan">
            Preparing the next generation
            <br />
            of fighters and helping today's
            <br />
            athletes go further.
          </p>
        </div>

        <div className="about-mission-content about-mission-content--why">
          <h2 className="about-mission-title">Why We Exist</h2>

          <div className="about-mission-text">
            <p>
              Medieval battles are growing, but getting into the sport has always been hard.
              Newcomers rarely know where to start or who will teach them,{' '}
              <strong>armour is expensive</strong>, and many fighters learn by trial and error.
            </p>

            <p>
              At the same time, the generation of veterans who built the sport{' '}
              <strong>will not fight forever.</strong> Someone has to take their place.
            </p>

            <p>
              HMB Academies were created to bring new people into the movement and to raise the
              level of those already in it. Our aim is simple:{' '}
              <strong>
                make it easier to start, faster to progress, safer to train and more rewarding to
                compete.
              </strong>
            </p>
          </div>
        </div>
      </div>

      {/* SECOND PART */}
      <div className="about-mission-row">
        <div className="about-mission-content about-mission-content--who">
          <h2 className="about-mission-title">
            <span className="about-mission-outline">Who</span> Can Join
          </h2>

          <div className="about-mission-text">
            <p>
              Our academies are open to men and women aged <strong>18 and over</strong>, whatever
              their level. Complete beginners start from scratch, and experienced fighters come to
              train harder, sharpen their skills and find a team. Whether you want to become a
              champion, stay in shape or simply try something unlike anything else,{' '}
              <strong>you will find your place here.</strong>
            </p>
          </div>

          <p className="about-mission-slogan">
            Beginner or veteran, there is
            <br />a place for you in the lists.
          </p>
        </div>

        <div className="about-mission-image">
          <img
            src="/images/AboutPage/mission/who-can-join.png"
            alt="HMB fighters practising medieval combat"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
