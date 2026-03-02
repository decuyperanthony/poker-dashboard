import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';

const PageLayout = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => <div className={cn('mx-auto max-w-105', className)}>{children}</div>;

export { PageLayout };
