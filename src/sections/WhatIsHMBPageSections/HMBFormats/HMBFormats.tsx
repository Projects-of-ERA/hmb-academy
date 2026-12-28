import './HMBFormats.css';

const formats = [
  {
    id: 'duels',
    title: 'Duels',
    image: '/images/WhatIsHMBPage/formats/duels.png',
    position: 'bottom',
    description: (
      <>
        A duel is a <strong>one-on-one fight</strong> with a fixed set of weapons: sword and shield,
        sword and buckler, longsword or poleaxe. Each clean hit scores a point, and when time runs
        out, the fighter with more points wins. Strength matters less here than precise technique,
        timing and the stamina to stay sharp until the last second. The most versatile fighters also
        compete in the triathlon, where they fight with three different weapon sets one
        after&nbsp;another.
      </>
    ),
  },
  {
    id: 'professional-fights',
    title: 'Professional Fights',
    image: '/images/WhatIsHMBPage/formats/professional-fights.png',
    position: 'top',
    description: (
      <>
        Professional fights are often described as <strong>MMA in armour</strong>, and the
        comparison is fair. Fighters can strike with the weapon and the shield, punch, kick, use
        knees and elbows, throw their opponent and keep fighting on the ground. Bouts are often held
        by weight category, and the demand everything at once: power, endurance and a wide range of
        fighting skills.
      </>
    ),
  },
  {
    id: 'buhurt',
    title: 'Buhurt',
    image: '/images/WhatIsHMBPage/formats/buhurt.png',
    position: 'bottom',
    description: (
      <>
        Buhurt is where HMB becomes a team sport, something you rarely see in combat sports. The
        word comes from an old French term for a tournament clash. Two teams meet in the lists, and
        each tries to take every opponent out of the fight: a fighter is eliminated as soon as any
        part of the body other than the feet touches the ground. Teams can do it with strikes,
        grappling or clever movement. Fights range from 3v3 to 5v5, 7v7, 12v12 and more, and in all
        of them individual strength only takes a team so far. Coordination, tactics and the ability
        to make quick decisions under pressure decide who stays standing.
      </>
    ),
  },
  {
    id: 'mass-battles',
    title: 'Mass Battles',
    image: '/images/WhatIsHMBPage/formats/mass-battles.png',
    position: 'top',
    description: (
      <>
        In mass battles, dozens of fighters on each side, and sometimes more than a hundred, take
        the field at the same time. Of all HMB formats, this one comes closest to the medieval
        battles people know from history books and films, with the difference that here every
        fighter is fighting for&nbsp;real.
      </>
    ),
  },
] as const;

export function HMBFormats() {
  return (
    <section className="hmb-formats" id="hmb-formats">
      <div className="hmb-formats-container mx-auto w-full px-4 lg:px-10">
        <div className="hmb-formats-grid">
          {formats.map((format) => (
            <article
              className={`hmb-formats-card hmb-formats-card--${format.position}`}
              key={format.id}
              style={{ backgroundImage: `url(${format.image})` }}>
              <div className="hmb-formats-body">
                <h2 className="hmb-formats-title">{format.title}</h2>

                <div className="hmb-formats-content">
                  <p className="hmb-formats-description">{format.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
