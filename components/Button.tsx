import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'minimal';
  icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  icon = true, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-4 text-sm uppercase tracking-widest transition-all duration-300 font-medium group";
  
  const variants = {
    primary: "bg-white text-brand-black hover:bg-brand-accent hover:text-white border border-transparent",
    outline: "bg-transparent text-white border border-neutral-700 hover:border-white",
    minimal: "bg-transparent text-white hover:text-brand-accent p-0 justify-start"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
      {icon && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
};