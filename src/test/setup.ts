import '@testing-library/jest-dom/vitest';

// TanStack Virtual uses ResizeObserver which is not available in jsdom
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};
