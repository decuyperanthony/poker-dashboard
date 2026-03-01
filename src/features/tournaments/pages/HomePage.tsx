import { HeroBanner } from '../components/HeroBanner';
import { TournamentList } from '../components/TournamentList';

const HomePage = () => (
  <div className="mx-auto max-w-105 space-y-3">
    <HeroBanner />
    <TournamentList />
  </div>
);

export { HomePage };
