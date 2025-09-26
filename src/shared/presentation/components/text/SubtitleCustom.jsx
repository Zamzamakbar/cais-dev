
const SubtitleCustom =({className,children})=>{
    return(
         <div className={`text-md text-gray-500 dark:text-gray-400 ${className}`}>{children}</div>
    );
};
export default SubtitleCustom;