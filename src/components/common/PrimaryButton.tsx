import React from 'react';
import { Loader2 } from 'lucide-react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'yellow' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  iconPosition = 'left',
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none disabled:active:scale-100';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 rounded-pw-sm gap-1.5',
    md: 'text-sm px-5 py-2.5 rounded-pw gap-2 shadow-sm',
    lg: 'text-base px-6 py-3.5 rounded-pw-lg gap-2.5 font-bold shadow-soft-purple',
  };

  const variantStyles = {
    primary: 'bg-brand-purple hover:bg-brand-purpleHover text-white shadow-soft-purple hover:shadow-purple-glow',
    secondary: 'bg-brand-lavender hover:bg-purple-100 text-brand-purple border border-purple-200',
    yellow: 'bg-brand-yellow hover:bg-[#F5D52B] text-brand-textPrimary font-bold shadow-sm',
    outline: 'border border-brand-border hover:border-brand-purple text-brand-textPrimary hover:text-brand-purple bg-white',
    ghost: 'text-brand-textSecondary hover:text-brand-purple hover:bg-brand-lavender',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {!isLoading && icon && iconPosition === 'right' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </button>
  );
};
