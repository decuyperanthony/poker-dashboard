import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { MAIN_CONTENT_ID } from '@/constants';
import { tournaments } from '@/data';
import { LocaleProvider } from '@/i18n';
import { fr } from '@/i18n/locales';

import { TournamentList } from './TournamentList';

/**
 * The virtualiser looks up the scroll container via getElementById.
 * jsdom has no layout engine, so we inject a container with mocked
 * dimensions so the virtualiser can compute visible items.
 */
const createScrollContainer = () => {
  const el = document.createElement('main');
  el.id = MAIN_CONTENT_ID;
  Object.defineProperty(el, 'offsetHeight', { value: 800, configurable: true });
  Object.defineProperty(el, 'clientHeight', { value: 800, configurable: true });
  el.getBoundingClientRect = () => ({
    top: 0,
    left: 0,
    bottom: 800,
    right: 400,
    width: 400,
    height: 800,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
  document.body.appendChild(el);
  return el;
};

describe('TournamentList', () => {
  let scrollContainer: HTMLElement;

  beforeEach(() => {
    scrollContainer = createScrollContainer();
  });

  afterEach(() => {
    scrollContainer.remove();
  });

  it('renders column headers', () => {
    render(<TournamentList />, { wrapper: LocaleProvider });
    expect(screen.getByText(fr.columnHeaders.startDate)).toBeInTheDocument();
    expect(screen.getByText(fr.columnHeaders.name)).toBeInTheDocument();
    expect(screen.getByText(fr.columnHeaders.prizepool)).toBeInTheDocument();
  });

  it('renders TOP TOURNOI banner', () => {
    render(<TournamentList />, { wrapper: LocaleProvider });
    expect(
      screen.getAllByText(fr.sectionLabels.topTournament).length,
    ).toBeGreaterThan(0);
  });

  it('renders a virtualised subset of rows', () => {
    render(<TournamentList />, { wrapper: LocaleProvider });
    const listItems = screen.getAllByRole('listitem');
    expect(listItems.length).toBeGreaterThan(0);
    expect(listItems.length).toBeLessThan(tournaments.length);
  });
});
