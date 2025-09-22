import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";

const FormAddEdit = ({ title, formData, onInputChange, onSubmit, onClose }) => {
  const riskOptions = [
            { label: "Sangat Rendah", value: "sangat rendah" },
            { label: "Rendah", value: "rendah" },
            { label: "Sedang", value: "sedang" },
            { label: "Tinggi", value: "tinggi" },
            { label: "Sangat Tinggi", value: "sangat tinggi" },
          ]
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Nama Perusahaan</Label>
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
        <Label>Tingkat Resiko</Label>
        <Options
          name="resiko"
          onChange={onInputChange}
          options={riskOptions}
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
      </div>
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose}>
          Batal
        </Button>
        <Button variant="success" rounded="lg" size="md" type="submit" onClick={onClose}>
          {title.includes("Edit") ? "Update" : "Simpan"}
        </Button>
      </div>
    </form>
  );
};

export default FormAddEdit;