import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'light' | 'outline-light' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  withArrow?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-olive text-porcelain hover:bg-olive-dark border border-olive',
  secondary: 'bg-transparent text-charcoal border border-charcoal/30 hover:border-charcoal hover:bg-ivory/60',
  ghost: 'bg-transparent text-charcoal hover:text-olive border border-transparent',
  light: 'bg-porcelain text-charcoal hover:bg-ivory border border-porcelain',
  'outline-light': 'bg-transparent text-porcelain border border-porcelain/45 hover:border-porcelain hover:bg-porcelain/10',
  danger: 'bg-transparent text-red-800 border border-red-800/30 hover:bg-red-50'
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs tracking-[0.16em]',
  lg: 'px-8 py-3.5 text-xs tracking-[0.18em]'
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  to,
  withArrow = false,
  className = '',
  children,
  ...rest
}) => {
  const classes = `group inline-flex items-center justify-center gap-2.5 font-sans uppercase font-medium transition-colors duration-300 disabled:opacity-45 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
};
