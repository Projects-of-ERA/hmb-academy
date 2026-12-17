import './AboutTraining.css';

export function AboutTraining() {
  return (
    <section className="about-training" id="about-training">
      <div className="about-training-container">
        {/* LEFT CONTENT */}
        <div className="about-training-content about-training-content--left">
          <h2 className="about-training-title">How We Train</h2>

          <div className="about-training-text">
            <p>
              Training follows a programme designed specifically for medieval battles and tested in
              practice. Its core principle is <strong>steady, structured progress.</strong>
            </p>

            <p>
              You start with technique, general fitness and sport-specific conditioning. Drills and
              sparring take place in <strong>soft gear with safe padded weapons</strong>, so you can
              fight from your very first sessions while building a solid foundation. As your skills
              grow, the work moves from simple to complex, and you step into{' '}
              <strong>real armour with steel weapons.</strong>
            </p>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className="about-training-image">
          <img
            src="/images/AboutPage/training/training-image.png"
            alt="HMB athlete training with a steel bar"
            loading="lazy"
          />

          <p className="about-training-slogan">
            Step by step, from soft gear
            <br />
            to steel, at your own pace.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-training-content about-training-content--right">
          <div className="about-training-text">
            <p>
              How fast that happens depends on you. The pace is set{' '}
              <strong>individually for each athlete</strong>, based on their starting level, goals
              and progress in training, so you move into steel as soon as you are ready for it.
            </p>

            <p>
              Every academy follows <strong>the same programmes</strong>, so the quality of training
              does not depend on the city. At the same time, each academy keeps its own recognisable
              fighting style with its own strengths.
            </p>

            <p>
              <strong>Fighters of world renown</strong> regularly visit the academies to give
              masterclasses and share their experience with the new generation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
