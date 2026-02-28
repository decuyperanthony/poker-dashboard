import { NavLink } from 'react-router-dom';

import homeActive from '@/assets/tabbar/Home-Actif.svg';
import homeInactive from '@/assets/tabbar/Home-Inactif.svg';
import readmeActive from '@/assets/tabbar/Readme-Actif.svg';
import readmeInactive from '@/assets/tabbar/Readme-Inactif.svg';
import { TAB_LABELS } from '@/constants';

type NavItem = {
  to: string;
  label: string;
  iconActive: string;
  iconInactive: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    to: '/',
    label: TAB_LABELS.home,
    iconActive: homeActive,
    iconInactive: homeInactive,
  },
  {
    to: '/readme',
    label: TAB_LABELS.readme,
    iconActive: readmeActive,
    iconInactive: readmeInactive,
  },
];

const BottomNav = () => {
  return (
    <nav
      aria-label="Navigation principale"
      className="flex shrink-0 items-center justify-around border-t border-neutral-800 bg-background pb-[env(safe-area-inset-bottom)]"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'}>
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
                className="h-6 w-6"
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
