import { lazy, Suspense, type ReactNode } from 'react';

import { ROUTES, TAB_LABELS } from '@/constants';
import { assets } from '@/constants/assets';
import { HomePage } from '@/features/tournaments';

const LazyReadmePage = lazy(() =>
  import('@/features/readme').then((m) => ({ default: m.ReadmePage })),
);

type AppRoute = {
  path: string;
  label: string;
  iconActive: string;
  iconInactive: string;
  element: ReactNode;
};

export const routes = [
  {
    path: ROUTES.home,
    label: TAB_LABELS.home,
    iconActive: assets.tabbar.homeActive,
    iconInactive: assets.tabbar.homeInactive,
    element: <HomePage />,
  },
  {
    path: ROUTES.readme,
    label: TAB_LABELS.readme,
    iconActive: assets.tabbar.readmeActive,
    iconInactive: assets.tabbar.readmeInactive,
    element: (
      <Suspense fallback={null}>
        <LazyReadmePage />
      </Suspense>
    ),
  },
] satisfies AppRoute[];
