import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'light';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  withArrow?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  to,
  withArrow = false,
  className = '',
  children,
  ...props
}) => {
  const base =
    'group inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35483B] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary: 'bg-[#35483B] text-[#F4F1E9] hover:bg-[#252A25]',
    secondary: 'bg-[#E5DED0] text-[#252A25] hover:bg-[#B39A78] hover:text-white',
    outline: 'border border-[#35483B] text-[#35483B] hover:bg-[#35483B] hover:text-[#F4F1E9]',
    ghost: 'text-[#252A25] hover:text-[#35483B] px-0 rounded-none',
    light: 'bg-[#F4F1E9] text-[#252A25] hover:bg-[#E5DED0]',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2 min-h-[38px]',
    md: 'text-sm px-6 py-3 min-h-[44px]',
    lg: 'text-base px-8 py-4 min-h-[52px]',
  };

  const classes = `${base} ${variants[variant]} ${variant !== 'ghost' ? sizes[size] : 'py-1 text-sm'} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
    <button className={classes} {...props}>
      {content}
    </button>
  );
};
