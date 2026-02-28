import { NavLink } from 'react-router-dom';

import { routes } from '@/app/routes';
import { ROUTES } from '@/constants';
import { cn } from '@/lib/cn';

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
          className={({ isActive }) =>
            cn(
              'flex min-h-11 flex-col items-center justify-center gap-0.5 px-6 py-2 text-xs text-neutral-400',
              isActive && 'font-semibold text-white',
            )
          }
        >
          {({ isActive }) => (
            <>
              <img
                src={isActive ? route.iconActive : route.iconInactive}
                alt=""
                aria-hidden="true"
                className="size-6"
              />
              {route.label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export { BottomNav };
