import { AboutFuture } from '../../sections/AboutPageSections/AboutFuture/AboutFuture';
import { AboutHero } from '../../sections/AboutPageSections/AboutHero/AboutHero';
import { AboutMission } from '../../sections/AboutPageSections/AboutMission/AboutMission';
import { AboutTraining } from '../../sections/AboutPageSections/AboutTraining/AboutTraining';

export function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutMission />
      <AboutTraining />
      <AboutFuture />
    </main>
  );
}
