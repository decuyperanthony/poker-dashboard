import { type ReactNode } from 'react';

import { ROUTES, TAB_LABELS } from '@/constants';
import { assets } from '@/constants/assets';
import { ReadmePage } from '@/features/readme';
import { HomePage } from '@/features/tournaments';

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
    element: <ReadmePage />,
  },
] satisfies AppRoute[];
