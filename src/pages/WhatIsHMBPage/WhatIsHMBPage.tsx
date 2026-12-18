import { ArmourWeapons } from '../../sections/WhatIsHMBPageSections/ArmourWeapons/ArmourWeapons';
import { HMBFormats } from '../../sections/WhatIsHMBPageSections/HMBFormats/HMBFormats';
import { HMBHistory } from '../../sections/WhatIsHMBPageSections/HMBHistory/HMBHistory';
import { HMBSafety } from '../../sections/WhatIsHMBPageSections/HMBSafety/HMBSafety';
import { WhatIsHMBHero } from '../../sections/WhatIsHMBPageSections/WhatIsHMBHero/WhatIsHMBHero';
import { WhoFightsHMB } from '../../sections/WhatIsHMBPageSections/WhoFightsHMB/WhoFightsHMB';
import { WhyDifferent } from '../../sections/WhatIsHMBPageSections/WhyDifferent/WhyDifferent';

export function WhatIsHMBPage() {
  return (
    <main>
      <WhatIsHMBHero />
      <WhyDifferent />
      <HMBHistory />
      <HMBFormats />
      <ArmourWeapons />
      <HMBSafety />
      <WhoFightsHMB />
    </main>
  );
}
