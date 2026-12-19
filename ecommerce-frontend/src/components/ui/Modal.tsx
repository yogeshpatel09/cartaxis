import type { ReactNode } from "react";
import { useEffect } from "react";
import Icon from "./Icon";

interface IModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    title?: string;
    size?: "sm" | "md" | "lg" | "xl";
    showCloseButton?: boolean;
}

const Modal = ({
    isOpen,
    onClose,
    children,
    title,
    size = "md",
    showCloseButton = true,
}: IModalProps) => {
    const sizes = {
        sm: "max-w-sm",
        md: "max-w-lg",
        lg: "max-w-2xl",
        xl: "max-w-4xl",
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? "modal-title" : undefined}
                className={`w-full ${sizes[size]} max-h-[90vh] overflow-y-auto rounded-card bg-surface shadow-xl`}
            >
                {(title || showCloseButton) && (
                    <div className="flex items-center justify-between border-b border-border px-5 py-4">
                        {title && (
                            <h2 id="modal-title" className="text-lg font-semibold">
                                {title}
                            </h2>
                        )}

                        {showCloseButton && (
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close modal"
                                className="ml-auto rounded-lg p-1 text-text-secondary hover:bg-surface-secondary hover:text-foreground"
                            >
                                <Icon name="IconX" size={20} />
                            </button>
                        )}
                    </div>
                )}

                <div className="p-5">{children}</div>
            </div>
        </div>
    );
};

export default Modal;