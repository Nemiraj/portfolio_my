import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon: Icon,
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-[15px] transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary: 'bg-[#C9F31D] text-[#070707] hover:bg-[#d8ff3c] hover:-translate-y-0.5',
    secondary: 'bg-[#1F1F1F] text-white border border-white/10 hover:border-[#C9F31D] hover:text-[#C9F31D]',
    outline: 'bg-transparent text-white border border-white/15 hover:bg-[#C9F31D] hover:text-[#070707] hover:border-[#C9F31D]',
    ghost: 'bg-transparent text-white/80 hover:text-[#C9F31D]',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-8 py-3.5 text-base',
    lg: 'px-9 py-4 text-base',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      style={{ fontFamily: 'DM Sans, sans-serif' }}
      disabled={isLoading}
      {...props}
    >
      {children}
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4" />
      ) : null}
    </button>
  );
};

export default Button;
