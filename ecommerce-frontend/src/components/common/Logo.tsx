import Icon from "../ui/Icon";


interface ILogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

const Logo = ({
  size = "md",
  showTagline = false,
  className = "",
}: ILogoProps) => {
  const sizes = {
    sm: {
      icon: 24,
      title: "text-xl",
      tagline: "text-[10px]",
    },
    md: {
      icon: 30,
      title: "text-2xl",
      tagline: "text-xs",
    },
    lg: {
      icon: 36,
      title: "text-3xl",
      tagline: "text-sm",
    },
  };

  const currentSize = sizes[size];

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="flex items-center justify-center rounded-xl bg-primary p-2 text-white">
        <Icon
          name="IconShoppingBag"
          size={currentSize.icon}
          strokeWidth={1.8}
        />
      </div>

      <div className="flex flex-col">
        <span
          className={`${currentSize.title} font-bold leading-none tracking-tight text-foreground`}
        >
          Cart<span className="text-primary">Axis</span>
        </span>

        {showTagline && (
          <span className={`${currentSize.tagline} mt-1 text-text-secondary`}>
            All Your Shopping, One Destination.
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;