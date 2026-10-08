import React from 'react';
import { cn } from '../lib/utils';

export interface IconBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ElementType;
  children?: React.ReactNode;
  active?: boolean;
  selected?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  iconClassName?: string;
}

export const IconBadge: React.FC<IconBadgeProps> = ({
  icon: Icon,
  children,
  active = false,
  selected = false,
  size = 'md',
  className,
  iconClassName,
  ...props
}) => {
  const isDarkActive = active || selected;

  const sizeClasses = {
    sm: 'w-10 h-10 rounded-xl',
    md: 'w-12 h-12 rounded-[14px]',
    lg: 'w-14 h-14 rounded-2xl',
  }[size];

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }[size];

  return (
    <div
      data-active={isDarkActive ? 'true' : undefined}
      className={cn(
        'icon-badge flex items-center justify-center shrink-0 transition-all duration-300 ease-in-out',
        sizeClasses,
        isDarkActive
          ? 'bg-primary text-primary-foreground shadow-sm scale-105'
          : 'bg-muted text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-focus-within:bg-primary group-focus-within:text-primary-foreground group-focus-visible:bg-primary group-focus-visible:text-primary-foreground hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground active:bg-primary active:text-primary-foreground',
        className
      )}
      {...props}
    >
      {Icon && <Icon className={cn(iconSizes, 'stroke-current transition-colors duration-300', iconClassName)} />}
      {children}
    </div>
  );
};
