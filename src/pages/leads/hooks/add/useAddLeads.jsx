import { useDispatch, useSelector } from "react-redux";
import { addLeads, draftFormData, } from "../../store/addLeadsSlice";
import { useEffect } from "react";


export const useAddLeads = () => {
  const dispatch = useDispatch();
  const { formData } = useSelector((state) => state.addleads);
  
  useEffect(() => {
  
  },[dispatch]);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log("FormAdd value:", formData);
    dispatch(draftFormData({ [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(addLeads(formData)).then(() => {
      dispatch(draftFormData({ }));
    });
  };

  return {
    handleInputChange,
    handleSubmit,
    
  };
};