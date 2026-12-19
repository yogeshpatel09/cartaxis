
import { Link } from "react-router-dom";
import Icon from "../ui/Icon";

export interface IBreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: IBreadcrumbItem[];
}

const Breadcrumb = ({ items }: BreadcrumbProps) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <Icon
                  name="IconChevronRight"
                  size={15}
                  className="text-text-muted"
                />
              )}

              {item.href && !isLast ? (
                <Link
                  to={item.href}
                  className="text-text-muted transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLast
                      ? "font-medium text-foreground"
                      : "text-text-muted"
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
