import { NavLink } from 'react-router-dom';

import { routes } from '@/app/routes';
import { ROUTES } from '@/constants';

const BottomNav = () => {
  return (
    <nav
      aria-label="Navigation principale"
      className="flex shrink-0 items-center justify-around border-t border-neutral-800 bg-background pb-[env(safe-area-inset-bottom)]"
    >
      {routes.map((route) => (
        <NavLink
          key={route.path}
          to={route.path}
          end={route.path === ROUTES.home}
        >
          {({ isActive }) => (
            <span
              className={`flex flex-col items-center gap-0.5 px-6 py-2 text-xs ${
                isActive ? 'font-semibold text-white' : 'text-neutral-400'
              }`}
            >
              <img
                src={isActive ? route.iconActive : route.iconInactive}
                alt=""
                aria-hidden="true"
                className="size-6"
              />
              {route.label}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export { BottomNav };
