import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";

const FormAdd = ({ title, onInputChange, entitasOptions, layananOptions, onSubmit, onClose }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div className="grid grid-cols-2 gap-4 flex items-center">
        <div>
          <Label>Entitas</Label>
          <OptionSearch
            type="text"
            name="entitas"
            options={entitasOptions}
            onChange={onInputChange}
            required
          />
        </div>
        <div>
          <Label>Layanan</Label>
          <Options
            name="layanan"
            options={layananOptions}
            onChange={onInputChange}
            required
          />
        </div>
        <div>
          <Label>Nama</Label>
          <InputField
            type="text"
            name="nama"
            onChange={onInputChange}
            required
          />
        </div>
        <div>
          <Label>Deskripsi</Label>
          <InputField
            type="textarea"
            name="deskripsi"
            onChange={onInputChange}
            required
          />
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose}>
          Batal
        </Button>
        <Button variant="success" rounded="lg" size="md" type="submit">
          Simpan
        </Button>
      </div>
    </form>
  );
};

export default FormAdd;