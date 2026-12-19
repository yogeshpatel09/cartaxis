import type { InputHTMLAttributes, ReactNode } from "react";

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const Input = ({
  label,
  error,
  leftIcon,
  rightIcon,
  className = "",
  ...props
}: IInputProps) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}

      <div
        className={`
          flex items-center gap-2 rounded-button border bg-surface px-3
          transition-colors focus-within:border-primary
          ${error ? "border-danger" : "border-border"}
          ${props.disabled ? "cursor-not-allowed opacity-60" : ""}
        `}
      >
        {leftIcon && (
          <span className="shrink-0 text-text-secondary">{leftIcon}</span>
        )}

        <input
          className={`
            min-w-0 w-full bg-transparent py-3 text-sm text-foreground
            outline-none placeholder:text-text-muted
            ${className}
          `}
          {...props}
        />

        {rightIcon && (
          <span className="shrink-0 text-text-secondary">{rightIcon}</span>
        )}
      </div>

      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
};

export default Input;