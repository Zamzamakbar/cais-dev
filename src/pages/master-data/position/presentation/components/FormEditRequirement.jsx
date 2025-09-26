import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import Button from "../../../../../shared/presentation/components/button/Button";
import { branchOptions } from "../constants/BranchOptions";

const FormEditRequirement = ({ title,formData,availableSales, onInputChange, onSubmit, onClose }) => {
  
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Requirement</Label>
        <InputField
          type="text"
          name="requirement"
          value={formData.requirement}   
          onChange={onInputChange}       
          
        />
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose}>
          Batal
        </Button>
        <Button variant="success" rounded="lg" size="md" type="submit" >
          Simpan
        </Button>
      </div>
    </form>
  );
};

export default FormEditRequirement;