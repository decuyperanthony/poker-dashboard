import { render, screen } from '@testing-library/react';

import { Header } from '@/app/layout/Header';

describe('Header', () => {
  it('renders the Winamax logo', () => {
    render(<Header />);

    expect(screen.getByAltText('Winamax')).toBeInTheDocument();
  });
});
