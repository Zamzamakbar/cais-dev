const TitleCustom = ({ children, className = "" }) => {
    return <div className={`text-2xl font-semibold dark:text-accent ${className}`}>{children}</div>;
};
export default TitleCustom;
