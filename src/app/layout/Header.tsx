import { assets } from '@/constants/assets';

const Header = () => {
  return (
    <header className="flex h-11 shrink-0 items-center justify-center bg-background">
      <img src={assets.logo} alt="Winamax" className="h-5" />
    </header>
  );
};

export { Header };
