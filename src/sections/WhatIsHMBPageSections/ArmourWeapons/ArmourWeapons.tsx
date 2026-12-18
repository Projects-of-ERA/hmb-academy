import './ArmourWeapons.css';

export function ArmourWeapons() {
  return (
    <section className="armour-weapons" id="armour-weapons">
      <div className="armour-weapons-container mx-auto w-full px-4 lg:px-10">
        {/* IMAGE */}
        <div className="armour-weapons-image">
          <img
            src="/images/WhatIsHMBPage/armour-weapons/armour-image.png"
            alt="Historical medieval steel helmets and armour"
            loading="lazy"
          />
        </div>

        {/* CONTENT */}
        <div className="armour-weapons-content">
          <h2 className="armour-weapons-title">
            <span>Armour</span>
            <span>And Weapons</span>
          </h2>

          <div className="armour-weapons-text">
            <p>
              HMB armour recreates protection from the <strong>14th to the 16th century.</strong>{' '}
              Each kit is based on historical examples from a specific period and region, down to
              the shape of the helmet and gauntlets, and a full set usually weighs between{' '}
              <strong>25 and 35 kg.</strong>
            </p>

            <p>
              The weapons follow the same historical logic. Fighters use both bladed weapons and
              polearms: swords, axes, maces, halberds and poleaxes. All of them are made of blunted
              steel, with strict limits on size and weight.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
