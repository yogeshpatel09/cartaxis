import Icon from "../ui/Icon";
import type { ComponentProps } from "react";


interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: ComponentProps<typeof Icon>["name"];
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState = ({
  title = "No Data Found",
  message = "There is nothing to display right now.",
  icon = "IconInbox",
  actionLabel,
  onAction,
}: EmptyStateProps) => {
  return (
    <div className="rounded-card border border-border bg-surface px-6 py-12 text-center">
      <Icon
        name={icon}
        size={44}
        strokeWidth={1.4}
        className="mx-auto text-text-muted"
      />

      <h2 className="mt-4 text-lg font-semibold text-foreground">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text-secondary">
        {message}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-button bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
