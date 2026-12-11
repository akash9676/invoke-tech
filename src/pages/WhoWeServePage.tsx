import { PageIntro } from '../components/PageIntro';
import { TierShowcase, type TierShowcaseProps } from '../components/TierShowcase';
import club from '/club.webp';

export default function WhoWeServePage({ onSelectTier }: TierShowcaseProps) {
  return (
    <>
      <PageIntro
        title="Who we serve"
        summary="From local pickleball clubs to national federations, we help sports organizations run events, support players, and understand their audiences."
        image={club}
      />
      <TierShowcase onSelectTier={onSelectTier} />
    </>
  );
}
