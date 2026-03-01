import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useRegistration } from './use-registration';

describe('useRegistration', () => {
  it('starts with no registrations', () => {
    const { result } = renderHook(() => useRegistration());

    expect(result.current.registeredIds.size).toBe(0);
  });

  it('adds an ID on first toggle', () => {
    const { result } = renderHook(() => useRegistration());

    act(() => result.current.toggleRegistration(42));

    expect(result.current.registeredIds.has(42)).toBe(true);
  });

  it('removes an ID on second toggle', () => {
    const { result } = renderHook(() => useRegistration());

    act(() => result.current.toggleRegistration(42));
    act(() => result.current.toggleRegistration(42));

    expect(result.current.registeredIds.has(42)).toBe(false);
  });

  it('handles multiple IDs independently', () => {
    const { result } = renderHook(() => useRegistration());

    act(() => result.current.toggleRegistration(1));
    act(() => result.current.toggleRegistration(2));
    act(() => result.current.toggleRegistration(1));

    expect(result.current.registeredIds.has(1)).toBe(false);
    expect(result.current.registeredIds.has(2)).toBe(true);
  });
});
