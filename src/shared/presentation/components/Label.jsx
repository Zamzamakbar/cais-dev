function Label({htmlFor,text,className}){
return(
     <label htmlFor={htmlFor} className={`block text-slate-800 dark:text-white text-sm font-semibold mb-1 ${className}`}>{text}</label>
);
}export default Label;