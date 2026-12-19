
interface LoadingStateProps {
  type?: "grid" | "list" | "default";
  count?: number;
  message?: string;
}

const LoadingState = ({
  type = "default",
  count = 8,
  message = "Loading...",
}: LoadingStateProps) => {
  if (type === "default") {
    return (
      <div
        className="flex min-h-[250px] flex-col items-center justify-center gap-3"
        role="status"
      >
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
        <p className="text-sm text-text-secondary">{message}</p>
      </div>
    );
  }

  return (
    <div
      className={
        type === "grid"
          ? "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          : "space-y-3"
      }
      role="status"
      aria-label={message}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-card border border-border/60 bg-surface"
        >
          {type === "grid" ? (
            <>
              <div className="aspect-square bg-surface-secondary" />
              <div className="space-y-3 p-4">
                <div className="mx-auto h-4 w-3/4 rounded bg-border" />
                <div className="mx-auto h-3 w-1/2 rounded bg-border" />
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4 p-4">
              <div className="h-16 w-16 shrink-0 rounded bg-surface-secondary" />
              <div className="flex-1 space-y-3">
                <div className="h-4 w-1/2 rounded bg-border" />
                <div className="h-3 w-3/4 rounded bg-border" />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LoadingState;
