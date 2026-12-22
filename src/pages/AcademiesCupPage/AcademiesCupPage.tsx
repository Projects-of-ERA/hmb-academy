import { AcademiesCupHero } from '../../sections/AcademiesCupPageSections/AcademiesCupHero/AcademiesCupHero';
import { HowCupWorks } from '../../sections/AcademiesCupPageSections/HowCupWorks/HowCupWorks';
import { TakePart } from '../../sections/AcademiesCupPageSections/TakePart/TakePart';
import { WhyCompetition } from '../../sections/AcademiesCupPageSections/WhyCompetition/WhyCompetition';

export function AcademiesCupPage() {
  return (
    <main>
      <AcademiesCupHero />
      <WhyCompetition />
      <HowCupWorks />
      <TakePart />
    </main>
  );
}
