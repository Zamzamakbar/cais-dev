import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { draftFormData, editLeads, fetchLeadsDataById } from "../../store/leadsViewSlice";

const useLeadsView = () => {
  
   const dispatch = useDispatch();
    const { formData, } = useSelector((state) => state.leadsview);


  const handleInputChange = (e) => {
      const { name, value } = e.target;
      console.log("FormView value:", formData);
      dispatch(draftFormData({ [name]: value }));
    };
  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(editLeads(formData)).then(() => {
      dispatch(fetchLeadsDataById(formData.id));
    });
  }

  return {
    handleSubmit,
  handleInputChange,
  };
};

export default useLeadsView;