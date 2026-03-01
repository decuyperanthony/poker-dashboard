import { NavLink } from 'react-router-dom';

import { routes } from '@/app/routes';
import { ROUTES } from '@/constants';

const BottomNav = () => {
  return (
    <nav
      aria-label="Navigation principale"
      className="flex shrink-0 items-center justify-around border-t border-border bg-background pb-[env(safe-area-inset-bottom)]"
    >
      {routes.map((route) => (
        <NavLink
          key={route.path}
          to={route.path}
          end={route.path === ROUTES.home}
          className="flex flex-col items-center justify-center gap-0.5 px-6 py-1 text-xs text-muted-foreground"
        >
          {({ isActive }) => (
            <>
              <img
                src={isActive ? route.iconActive : route.iconInactive}
                alt=""
                aria-hidden="true"
                className="size-8"
              />
              <span className="leading-none">{route.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export { BottomNav };
