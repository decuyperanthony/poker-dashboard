import '@testing-library/jest-dom/vitest';

// TanStack Virtual uses ResizeObserver which is not available in jsdom
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Force French locale for i18n context in tests (jsdom defaults to 'en')
Object.defineProperty(navigator, 'language', {
  value: 'fr-FR',
  writable: true,
});
