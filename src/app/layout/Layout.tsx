import { Outlet } from 'react-router-dom';

import { BottomNav } from '@/app/layout/BottomNav';
import { Header } from '@/app/layout/Header';

const Layout = () => {
  return (
    <div className="flex h-dvh flex-col font-archivo">
      <Header />
      <main className="flex-1 overflow-y-auto bg-background-alt">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export { Layout };
