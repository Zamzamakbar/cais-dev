import { useDispatch, useSelector } from "react-redux";
import { updateFilter, applyFilter, resetFilter } from "../../store/leadsSlice";

export const useFilter = () => {
  const dispatch = useDispatch();
  const { filterForm: formData, appliedFilters } = useSelector((state) => state.leads);

  console.log("formData:", formData);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateFilter({ [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(applyFilter(formData));
  };

  const handleReset = () => {
    dispatch(resetFilter());
  };

  return {
    formData,
    appliedFilters,
    handleInputChange,
    handleSubmit,
    handleReset,
  };
};