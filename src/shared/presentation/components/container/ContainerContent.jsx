const ContainerContent = ({ children, className = "", ...props }) => {
  return (
    
    <div className={`text-sm rounded-lg dark:bg-gray-600 ${className}`} {...props}>
        {children}
    </div>
    );
};

export default ContainerContent;