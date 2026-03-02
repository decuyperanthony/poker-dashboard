import { useCallback, useRef } from 'react';

export const useRegistration = () => {
  const registeredRef = useRef(new Set<number>());

  const toggleRegistration = useCallback((id: number): boolean => {
    const set = registeredRef.current;
    if (set.has(id)) {
      set.delete(id);
      return false;
    }
    set.add(id);
    return true;
  }, []);

  return { toggleRegistration };
};
