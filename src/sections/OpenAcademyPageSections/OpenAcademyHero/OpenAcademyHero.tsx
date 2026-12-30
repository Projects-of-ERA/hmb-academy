import './OpenAcademyHero.css';

export function OpenAcademyHero() {
  return (
    <section className="open-academy-hero">
      <div className="open-academy-hero-container mx-auto w-full px-4 lg:px-10">
        <div className="open-academy-hero-content">
          <h1 className="open-academy-hero-title">
            <span>Open</span>
            <span>An Academy</span>
          </h1>

          <div className="open-academy-hero-description">
            <p>
              If you have solid experience in medieval battles and want to build a strong training
              community where you live, HMB Academies can help you do it. You can open a new academy
              from scratch, or open one on the base of your existing club without giving up its
              name, its team or its identity.
            </p>

            <p>
              In both cases you get a tested way of working and the support of people who have
              already built academies in several countries, so you can spend your energy on training
              fighters rather than reinventing everything on your own.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
