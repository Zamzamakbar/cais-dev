import Button from "../../../../../shared/presentation/components/button/Button";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";

const FormAddTunjangan =({ title, onInputChange, onSubmit, onClose }) =>{
   return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Nama Tunjangan</Label>
        <InputField
          name="nama"         
        />
      </div>
      <div>
        <Label>Nominal Tunjangan</Label>
        <InputField
          type="rupiah"
          name="nominal"
        />
      </div>
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose}>
          Batal
        </Button>
        <Button variant="success" rounded="lg" size="md" type="submit" onClick={onClose}>
          Simpan
        </Button>
      </div>
    </form>
  );
};
export default FormAddTunjangan;