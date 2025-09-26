import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";


const FormAdd = ({ title, onInputChange, onSubmit, onClose,branchOptions }) => {
  
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Nama Tim</Label>
        <InputField
          type="text"
          name="nama"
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
        <Button variant="success" rounded="lg" size="md" type="submit">
          Simpan
        </Button>
      </div>
    </form>
  );
};

export default FormAdd;