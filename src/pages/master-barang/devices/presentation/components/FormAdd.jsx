import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import Button from "../../../../../shared/presentation/components/button/Button";

const FormAdd = ({ title, onInputChange,jenisBarangOptions, onSubmit, onClose }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div className="grid grid-cols-2 gap-4 flex items-center">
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
          <Label>Jenis Barang</Label>
          <OptionSearch
            name="jenis_barang"
            options={jenisBarangOptions}
            onChange={onInputChange}
            required
          />
        </div>
        
        <div>
          <Label>Harga</Label>
          <InputField
            type="rupiah"
            name="harga"
            onChange={onInputChange}
            required
          />
        </div>
        <div>
          <Label>Satuan</Label>
          <InputField
            type="text"
            name="satuan"
            onChange={onInputChange}
            
          />
        </div>
        <div>
          <Label>Masa Pakai</Label>
          <InputField
            type="number"
            name="masa_pakai"
            onChange={onInputChange}
            
          />
        </div>
        <div>
          <Label>Merk</Label>
          <InputField
            type="text"
            name="merk"
            onChange={onInputChange}
            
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