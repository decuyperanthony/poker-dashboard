import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { BottomNav } from '@/app/layout/BottomNav';
import { TAB_LABELS } from '@/constants';

const renderWithRouter = (initialRoute = '/') => {
  render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <BottomNav />
    </MemoryRouter>,
  );
};

describe('BottomNav', () => {
  it('renders a navigation landmark', () => {
    renderWithRouter();

    expect(
      screen.getByRole('navigation', { name: 'Navigation principale' }),
    ).toBeInTheDocument();
  });

  it('renders Home and Readme links', () => {
    renderWithRouter();

    expect(
      screen.getByRole('link', { name: TAB_LABELS.home }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: TAB_LABELS.readme }),
    ).toBeInTheDocument();
  });

  it('marks Home as active on root route', () => {
    renderWithRouter('/');

    const homeLink = screen.getByRole('link', { name: TAB_LABELS.home });
    expect(homeLink).toHaveAttribute('aria-current', 'page');
  });

  it('marks Readme as active on /readme route', () => {
    renderWithRouter('/readme');

    const readmeLink = screen.getByRole('link', { name: TAB_LABELS.readme });
    expect(readmeLink).toHaveAttribute('aria-current', 'page');
  });
});
