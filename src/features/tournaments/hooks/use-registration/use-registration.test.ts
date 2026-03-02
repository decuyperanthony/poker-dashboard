import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useRegistration } from './use-registration';

describe('useRegistration', () => {
  it('returns true on first toggle (register)', () => {
    const { result } = renderHook(() => useRegistration());

    expect(result.current.toggleRegistration(42)).toBe(true);
  });

  it('returns false on second toggle (unregister)', () => {
    const { result } = renderHook(() => useRegistration());

    result.current.toggleRegistration(42);

    expect(result.current.toggleRegistration(42)).toBe(false);
  });

  it('re-registers after unregister', () => {
    const { result } = renderHook(() => useRegistration());

    result.current.toggleRegistration(42);
    result.current.toggleRegistration(42);

    expect(result.current.toggleRegistration(42)).toBe(true);
  });

  it('handles multiple IDs independently', () => {
    const { result } = renderHook(() => useRegistration());

    expect(result.current.toggleRegistration(1)).toBe(true);
    expect(result.current.toggleRegistration(2)).toBe(true);
    expect(result.current.toggleRegistration(1)).toBe(false);

    // ID 2 still registered
    expect(result.current.toggleRegistration(2)).toBe(false);
  });
});
