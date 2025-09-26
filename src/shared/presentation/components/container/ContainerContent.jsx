const ContainerContent = ({ children }) => {
    return (
        <div className="bg-white dark:bg-gray-300 rounded-lg shadow-md p-6 text-sm">
            {children}
        </div>
    );
};

export default ContainerContent;
        