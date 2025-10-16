const Container = ({ children, className = "", ...props }) => {
  return (
    
    <div className={`p-2 text-sm rounded-lg ${className}`} {...props}>
        {children}
    </div>
    );
};

export default Container;