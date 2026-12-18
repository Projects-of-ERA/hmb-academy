import './HMBHistory.css';

const history = [
  {
    year: '1990',
    description: (
      <>
        HMB began in Eastern Europe in the late 1990s, when groups of historical fencers decided to
        stop holding back and started fighting at full contact in steel. For years it remained{' '}
        <strong>a niche passion of a few clubs</strong> that trained in parks and{' '}
        <strong>made much of their gear by hand.</strong>
      </>
    ),
  },
  {
    year: '2010',
    description: (
      <>
        Everything changed in 2010 with the first world championship, Battle of the Nations.{' '}
        <strong>Four national teams</strong> and about a hundred fighters took part, and the
        championship quickly became an annual event.
      </>
    ),
  },
  {
    year: '2013-2014',
    description: (
      <>
        By 2013 it brought together <strong>22&nbsp;national teams</strong>, women's categories
        joined in 2014.
      </>
    ),
  },
  {
    year: '2018-2019',
    description: (
      <>
        Professional fights in 2018 and in 2019 the championship gathered{' '}
        <strong>more than 900 fighters</strong>, with mass battles of 150 against 150.
      </>
    ),
  },
];

export function HMBHistory() {
  return (
    <section className="hmb-history" id="hmb-history">
      <div className="hmb-history-container mx-auto w-full px-4 lg:px-10">
        <h2 className="hmb-history-title">
          How It All <span>Started</span>
        </h2>

        <div className="hmb-history-list">
          {history.map((item) => (
            <article className="hmb-history-item" key={item.year}>
              <div className="hmb-history-item-heading">
                <h3 className="hmb-history-year">{item.year}</h3>

                <img
                  src="/images/WhatIsHMBPage/history/arrow-right.svg"
                  alt=""
                  aria-hidden="true"
                />
              </div>

              <p className="hmb-history-description">{item.description}</p>
            </article>
          ))}
        </div>

        <p className="hmb-history-slogan">
          <span>Today</span> HMB is practised
          <br />
          in more than 40 countries
          <br />
          around the world.
        </p>
      </div>
    </section>
  );
}
