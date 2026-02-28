import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { Layout } from '@/app/layout/Layout';
import { HomePage } from '@/features/tournaments';
import { ReadmePage } from '@/features/readme';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="readme" element={<ReadmePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export { AppRouter };
