import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center overflow-hidden font-bold transition-colors duration-300 ease-out whitespace-nowrap cursor-pointer uppercase tracking-widest rounded-sm';
    
    const variants = {
      primary: 'bg-white text-black hover:bg-gray-200',
      secondary: 'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20',
      outline: 'bg-transparent text-white border border-white/20 hover:bg-white hover:text-black',
      ghost: 'bg-transparent text-white hover:opacity-60',
    };

    const sizes = {
      sm: 'px-6 py-2 text-[10px]',
      md: 'px-12 py-3 text-[12px]',
      lg: 'px-12 py-4 text-[12px]',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="relative z-10">{props.children}</span>
      </motion.button>
    );
  }
);
Button.displayName = 'Button';
