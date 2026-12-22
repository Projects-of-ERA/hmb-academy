import './AcademiesCupHero.css';

export function AcademiesCupHero() {
  return (
    <section className="academies-cup-hero" id="academies-cup-hero">
      <div className="academies-cup-hero-container mx-auto w-full px-4 lg:px-10">
        <h1 className="academies-cup-hero-title">
          <span>HMB</span>
          <span>Academies</span>
          <span className="academies-cup-hero-outline">Cup</span>
        </h1>

        <p className="academies-cup-hero-slogan">
          Tournaments for fighters
          <span>at the start of their path</span>
        </p>
      </div>
    </section>
  );
}
