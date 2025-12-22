import React, { type FC, type MouseEventHandler } from "react";

/**
 * Extend this union whenever you add a new button style
 */
type ButtonVariant =
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark"
    | "outline-green"
    | "outline-matrix"
    | "link-white";

interface ButtonProps {
    children: React.ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    type?: "button" | "submit" | "reset";
    variant?: ButtonVariant;
    className?: string;
}

const Button: FC<ButtonProps> = ({
                                     children,
                                     onClick,
                                     type = "button",
                                     variant = "primary",
                                     className = "",
                                 }) => {
    /**
     * Maps variants to Bootstrap or custom classes
     */
    const variantClasses: Record<ButtonVariant, string> = {
        primary: "btn-primary",
        secondary: "btn-secondary",
        success: "btn-success",
        danger: "btn-danger",
        warning: "btn-warning",
        info: "btn-info",
        light: "btn-light",
        dark: "btn-dark",

        // ✅ CUSTOM VARIANTS
        "outline-green": "btn-outline-success",
        "outline-matrix": "btn-outline-info text-success",
        "link-white": "btn btn-link text-white p-0",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`btn ${variantClasses[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
