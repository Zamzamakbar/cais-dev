import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";

const FormAdd = ({ title, formData, onInputChange, onSubmit, onClose }) => {
  const branchOptions = [
            { label: "East", value: "east" },
            { label: "West 1", value: "west 1" },
            { label: "Central 1", value: "central 1" },
            { label: "Makassar", value: "makassar" },
            { label: "Central 2", value: "central 2" },
            { label: "West 2", value: "west 2" },
          ]
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Nama Tim</Label>
        <InputField
          type="text"
          name="nama"
          value={formData.nama}
          onChange={onInputChange}
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
          required
        />
      </div>
      <div>
        <Label>Branch</Label>
        <Options
          name="branch"
          onChange={onInputChange}
          options={branchOptions}
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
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

export default FormAdd;