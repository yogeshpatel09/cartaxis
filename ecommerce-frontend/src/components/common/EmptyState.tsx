import Icon from "../ui/Icon";



interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

const ErrorState = ({
  title = "Something went wrong",
  message = "We couldn't load the data. Please try again.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <div className="rounded-card border border-border bg-surface px-6 py-12 text-center">
      <Icon
        name="IconAlertCircle"
        size={42}
        strokeWidth={1.5}
        className="mx-auto text-danger"
      />

      <h2 className="mt-4 text-lg font-semibold text-foreground">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text-secondary">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-button bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
