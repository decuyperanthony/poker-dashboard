import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { Layout } from '@/app/layout/Layout';
import { ROUTES } from '@/constants';
import { ReadmePage } from '@/features/readme';
import { HomePage } from '@/features/tournaments';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="readme" element={<ReadmePage />} />
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export { AppRouter };
