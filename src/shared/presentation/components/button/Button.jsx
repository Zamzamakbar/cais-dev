
const Button = ({ children,type, variant = "primary", size = "md", onClick, disabled = false,
    className = "", rounded = "lg", ...props }) => {
    const variantStyles = {
        primary: "bg-primary hover:bg-color-navy text-white",
        secondary: "bg-gray-400 hover:bg-color-gray-light text-white",
        aqua: "bg-aqua hover:bg-aqua text-white",
        success: "bg-success hover:bg-color-aqua text-white",
        danger: "bg-danger hover:bg-[#d12a2d] text-white",
        outline: "bg-transparent border  hover:bg-color-gray-light text-color-primary dark:text-white  dark:hover:bg-accent-dark",
    };

    const sizeStyles = {
        sm: "px-2 py-1 text-xs",
        md: "px-6 py-2 text-sm",
        lg: "px-6 py-3 text-base",
    };

    const roundedStyles = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
    };
    const baseStyles =
        "font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed";

    const roundedClass = roundedStyles[rounded] || `rounded-${rounded}` || "rounded-lg";
    const ClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${roundedClass} ${className}`;

    return (
        <button
            type={type || 'button'}
            onClick={onClick}
            disabled={disabled}
            className={ClassName}
            aria-label={typeof children === "string" ? children : "Button"}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;