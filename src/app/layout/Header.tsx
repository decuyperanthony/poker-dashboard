import { assets } from '@/constants/assets';

const Header = () => {
  return (
    <header className="flex h-9 border-b-2 border-border shrink-0 items-center justify-center bg-background">
      <img src={assets.logo} alt="Winamax" className="h-8" />
    </header>
  );
};

export { Header };
