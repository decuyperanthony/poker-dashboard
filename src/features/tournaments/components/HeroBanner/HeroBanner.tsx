import { assets } from '@/constants/assets';

export const HeroBanner = () => (
  <div className="overflow-hidden rounded-2xl shadow-sm">
    <img src={assets.hero} alt="Tournois" className="w-full object-cover" />
  </div>
);

