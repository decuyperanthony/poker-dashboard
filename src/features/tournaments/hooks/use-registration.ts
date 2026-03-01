import { useCallback, useState } from 'react';

export const useRegistration = () => {
  const [registeredIds, setRegisteredIds] = useState<ReadonlySet<number>>(
    new Set(),
  );

  const toggleRegistration = useCallback((id: number) => {
    setRegisteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return { registeredIds, toggleRegistration };
};
