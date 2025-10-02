import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Button from "../../../../../shared/presentation/components/button/Button";

const FormAddEdit = ({ title, formData, onInputChange, onSubmit, onClose, disabled }) => {


  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Nama Management Fee</Label>
        <InputField
          type="text"
          name="nama"
          value={formData?.nama || ""} // Fallback untuk keamanan
          onChange={onInputChange}
    
          required 
          disabled={disabled} 
        />
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button
          variant="secondary"
          rounded="lg"
          size="md"
          onClick={onClose}
          disabled={disabled} // Nonaktifkan saat loading
        >
          Batal
        </Button>
        <Button
          variant="success"
          rounded="lg"
          size="md"
          type="submit"
          disabled={disabled} // Nonaktifkan saat loading
        >
          {title.includes("Lihat") ? "Update" : "Simpan"}
        </Button>
      </div>
    </form>
  );
};

export default FormAddEdit;