import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Button from "../../../../../shared/presentation/components/button/Button";
import TitleCustom from "../../../../../shared/presentation/components/text/TitleCustom";
import CalenderPicker from "../../../../../shared/presentation/components/field/CalenderPicker";


const FormAdd = ({ title, onInputChange, onSubmit, onClose }) => {
    
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <TitleCustom className="text-lg">{title}</TitleCustom>
       <div className="grid grid-cols-2 gap-4 flex items-center">
      <div>
        <Label>Nilai UMP</Label>
        <InputField
          type="rupiah"
          name="ump"
          onChange={onInputChange}        
          
        />
      </div>
      <div>
        <Label>Tanggal Berlaku</Label>
        <CalenderPicker

            name="tgl_berlaku"
            onChange={onInputChange}
            
          />
        
      </div>
      <div className="col-span-2">
        <Label>Sumber data</Label>
        <InputField
          type="textarea"
          name="sumber"
          onChange={onInputChange}        
          
        />
      </div>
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

export default FormAdd;