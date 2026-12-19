interface ILoaderProps {
    size?: "sm" | "md" | "lg";
    color?: string;
    fullScreen?: boolean;
    label?: string;
}

const Loader = ({
    size = "md",
    color = "border-primary",
    fullScreen = false,
    label,
}: ILoaderProps) => {
    const sizes = {
        sm: "h-4 w-4 border-2",
        md: "h-6 w-6 border-[3px]",
        lg: "h-10 w-10 border-4",
    };

    const content = (
        <div className="flex flex-col items-center justify-center gap-2">
            <span
                className={`
          inline-block animate-spin rounded-full border-current
          border-t-transparent ${sizes[size]} ${color}
        `}
                role="status"
                aria-label={label || "Loading"}
            />
            {label && (
                <span className="text-sm text-text-secondary">{label}</span>
            )}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                {content}
            </div>
        );
    }

    return content;
};

export default Loader;