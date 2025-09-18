const Container = ({ children, className = "", ...props }) => {
  return (
    
    <div className={`bg-white dark:bg-gray-600 rounded-xl shadow-lg p-6 text-sm ${className}`} {...props}>
        {children}
    </div>
    );
};

export default Container;