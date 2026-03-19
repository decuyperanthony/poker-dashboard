import { type VariantProps, cva } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/cn';

const typographyVariants = cva('', {
  variants: {
    variant: {
      title: 'text-base font-bold',
      subtitle: 'text-sm font-bold',
      emphasis: 'text-sm font-semibold',
      label: 'text-sm font-medium',
      body: 'text-sm',
      caption: 'text-xs',
      'caption-semibold': 'text-xs font-semibold',
    },
    color: {
      foreground: 'text-foreground',
      muted: 'text-muted',
      accent: 'text-brand-accent',
    },
  },
  defaultVariants: {
    variant: 'body',
    color: 'foreground',
  },
});

type AllowedElement =
  | 'p'
  | 'span'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'label'
  | 'li'
  | 'dt'
  | 'dd';

type TypographyProps = {
  as?: AllowedElement;
} & HTMLAttributes<HTMLElement> &
  VariantProps<typeof typographyVariants>;

export const Typography = ({
  as: Tag = 'p',
  className,
  variant,
  color,
  ...props
}: TypographyProps) => (
  <Tag
    className={cn(typographyVariants({ variant, color }), className)}
    {...props}
  />
);
