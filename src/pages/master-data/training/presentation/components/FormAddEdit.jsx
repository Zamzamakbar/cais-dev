import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";
import { TrainingOptions } from "../constants/TrainingOptions";

const FormAddEdit = ({ title, formData, onInputChange, onSubmit, onClose, }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Jenis Training</Label>
        <Options
          value={formData.jenis}
          name="jenis"
          onChange={onInputChange}
          options={TrainingOptions}
          
        />
      </div>
      <div>
        <Label>Nama</Label>
        <InputField
          type="text"
          name="nama"
          value={formData.nama}
          onChange={onInputChange}
          
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>JP</Label>
          <InputField
            type="number"
            name="jp"
            value={formData.jp}
            onChange={onInputChange}
            
            required
          />
        </div>
        <div>
          <Label>Menit</Label>
          <InputField
            type="number"
            name="menit"
            value={formData.menit}
            onChange={onInputChange}
            
            required
          />
        </div>
      </div>
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose} >
          Batal
        </Button>
        <Button variant="success" rounded="lg" size="md" type="submit" >
          {title.includes("Edit") ? "Update" : "Simpan"}
        </Button>
      </div>
    </form>
  );
};

export default FormAddEdit;