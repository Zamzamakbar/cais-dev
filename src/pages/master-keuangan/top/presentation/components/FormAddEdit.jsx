import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";


const FormAddEdit = ({ title, formData, onInputChange, onSubmit, onClose,  }) => {


  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>TOP</Label>
        <InputField
          type="number"
          name="nama"
          value={formData?.nama || ""} 
          onChange={onInputChange}
    
          required 
          
        />
      </div>
      <div>
        <Label>Persentase</Label>
        <InputField
          type="number"
          name="persentase"
          value={formData?.persentase || ""} 
          onChange={onInputChange}
          required 
          
        />
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button
          variant="secondary"
          rounded="lg"
          size="md"
          onClick={onClose}
        
        >
          Batal
        </Button>
        <Button
          variant="success"
          rounded="lg"
          size="md"
          type="submit"
       
        >
          {title.includes("Lihat") ? "Update" : "Simpan"}
        </Button>
      </div>
    </form>
  );
};

export default FormAddEdit;