import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Button from "../../../../../shared/presentation/components/button/Button";
import { JenisMenuOptions } from "../constants/JenisMenuOptions";
import IconPicker from "../../../../../shared/presentation/components/field/IconPicker";
import useMenuManager from "../../hooks/useMenuManager";

const FormAddEdit = ({ title, onClose }) => {
  const { formData, loading, handleInputChange, handleSubmit, menuOptions } = useMenuManager();

  // Fungsi untuk menambahkan prefix ke url berdasarkan url dari opsi menu yang dipilih
  const getPrefixedUrl = (url, selectedOption) => {
    if (formData.jenis_menu === "1" && selectedOption) {
      const selectedMenu = menuOptions.find((option) => option.value === formData.opsi_menu);
      const prefixUrl = selectedMenu ? selectedMenu.url : "";
      if (prefixUrl && url) {
        return `${prefixUrl}${url.startsWith("/") ? url : `/${url}`}`;
      }
    }
    return url;
  };

  // Handle input change dengan logika prefix untuk field url
  const handleUrlInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "url" && formData.jenis_menu === "1") {
      const prefixedUrl = getPrefixedUrl(value, formData.opsi_menu);
      handleInputChange({ target: { name, value: prefixedUrl } });
    } else {
      handleInputChange(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Jadikan Menu Sebagai?</Label>
          <Options
            name="jenis_menu"
            value={formData?.jenis_menu || ""}
            onChange={handleInputChange}
            options={JenisMenuOptions}
            placeHolder="Pilih Opsi"
          />
        </div>
        {formData.jenis_menu === "1" && (
          <div>
            <Label>Pilih Menu Utama</Label>
            <Options
              name="opsi_menu"
              value={formData?.opsi_menu || ""}
              onChange={handleUrlInputChange} // Perbaikan: Gunakan handleUrlInputChange
              options={menuOptions}
              placeHolder="Pilih Opsi"
            />
          </div>
        )}
        <div>
          <Label>Nama Menu</Label>
          <InputField
            type="text"
            name="nama"
            value={formData?.nama || ""}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <Label>Icon</Label>
          <IconPicker
            name="icon"
            value={formData?.icon || ""}
            onChange={handleInputChange}
            placeHolder="Pilih Ikon"
          />
        </div>
        <div>
          <Label>Path</Label>
          <InputField
            type="text"
            name="url"
            value={formData?.url || ""}
            onChange={handleUrlInputChange}
            required
          />
        </div>
      </div>
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose}>
          Batal
        </Button>
        <Button variant="success" rounded="lg" size="md" type="submit" disabled={loading}>
          {title.includes("Lihat") ? "Update" : "Simpan"}
        </Button>
      </div>
    </form>
  );
};

export default FormAddEdit;