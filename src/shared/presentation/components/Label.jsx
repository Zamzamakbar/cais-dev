function Label({htmlFor,text,className}){
return(
     <label htmlFor={htmlFor} className={`block text-gray-500 text-sm font-semibold mb-1 ${className}`}>{text}</label>
);
}export default Label;