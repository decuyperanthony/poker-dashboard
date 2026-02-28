import { NavLink } from 'react-router-dom';

import { ROUTES, TAB_LABELS } from '@/constants';
import { assets } from '@/constants/assets';

type NavItem = {
  to: string;
  label: string;
  iconActive: string;
  iconInactive: string;
};

const NAV_ITEMS = [
  {
    to: ROUTES.home,
    label: TAB_LABELS.home,
    iconActive: assets.tabbar.homeActive,
    iconInactive: assets.tabbar.homeInactive,
  },
  {
    to: ROUTES.readme,
    label: TAB_LABELS.readme,
    iconActive: assets.tabbar.readmeActive,
    iconInactive: assets.tabbar.readmeInactive,
  },
] satisfies NavItem[];

const BottomNav = () => {
  return (
    <nav
      aria-label="Navigation principale"
      className="flex shrink-0 items-center justify-around border-t border-neutral-800 bg-background pb-[env(safe-area-inset-bottom)]"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === ROUTES.home}>
          {({ isActive }) => (
            <span
              className={`flex flex-col items-center gap-0.5 px-6 py-2 text-xs ${
                isActive ? 'font-semibold text-white' : 'text-neutral-400'
              }`}
            >
              <img
                src={isActive ? item.iconActive : item.iconInactive}
                alt=""
                aria-hidden="true"
                className="size-6"
              />
              {item.label}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export { BottomNav };
