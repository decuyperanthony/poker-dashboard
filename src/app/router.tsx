import { type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { Layout } from '@/app/layout/Layout';
import { ROUTES } from '@/constants';
import { ReadmePage } from '@/features/readme';
import { HomePage } from '@/features/tournaments';

type AppRoute = {
  path: string;
  element: ReactNode;
};

const routes = [
  { path: ROUTES.home, element: <HomePage /> },
  { path: ROUTES.readme, element: <ReadmePage /> },
] satisfies AppRoute[];

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {routes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export { AppRouter };
