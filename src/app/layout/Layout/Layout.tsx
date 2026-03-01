import { Outlet } from 'react-router-dom';

import { BottomNav } from '@/app/layout/BottomNav';
import { Header } from '@/app/layout/Header';

export const Layout = () => {
  return (
    <div className="flex h-svh flex-col overflow-hidden font-archivo">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-card"
      >
        Aller au contenu
      </a>
      <Header />
      <main
        id="main-content"
        className="flex-1 overflow-y-auto overflow-x-hidden bg-background-page p-2"
      >
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

