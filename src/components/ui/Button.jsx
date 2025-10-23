import { cn } from "../../lib/utils";

const Button = ({
  children,
  variant = "primary",
  size = "default",
  className,
  ...props
}) => {
  const variants = {
    primary:
      "bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/30",
    secondary:
      "bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-50",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
  };

  const sizes = {
    default: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg",
    sm: "px-6 py-2 text-sm",
  };

  return (
    <button
      className={cn(
        "rounded-full font-semibold transition-all duration-200 inline-flex items-center justify-center",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
