import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";
import { riskOptions } from "../constants/riskOptions";

const FormAddEdit = ({ title, formData, onInputChange, onSubmit, onClose, disabled }) => {
  console.log("FormAddEdit formData:", formData); // Debug formData

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Nama Perusahaan</Label>
        <InputField
          type="text"
          name="nama"
          value={formData?.nama || ""} // Fallback untuk keamanan
          onChange={onInputChange}
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
          required // Selalu required untuk tambah/edit
          disabled={disabled} // Nonaktifkan saat loading
        />
      </div>
      <div>
        <Label>Tingkat Resiko</Label>
        <Options
          name="resiko"
          value={formData?.resiko || ""} // Fallback untuk keamanan
          onChange={onInputChange}
          options={riskOptions}
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
          disabled={disabled} // Nonaktifkan saat loading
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