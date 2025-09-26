import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import Button from "../../../../../shared/presentation/components/button/Button";
import { branchOptions } from "../constants/BranchOptions";

const FormAddSales = ({ title,formAddSales,availableSales, onInputChange, onSubmit, onClose }) => {
  console.log('wkwkwkwkw',availableSales)
  
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div>
        <Label>Nama Tim</Label>
        <InputField
          type="text"
          name="nama"
          value={formAddSales.nama}          
          readOnly
        />
      </div>
      <div>
        <Label>Cari Sales</Label>
        <OptionSearch
         name="sales_id"
          options={availableSales}
          onChange={onInputChange}
          placeHolder="Pilih Sales"
          
        />
      </div>
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose}>
          Batal
        </Button>
        <Button variant="success" rounded="lg" size="md" type="submit" >
          Simpan
        </Button>
      </div>
    </form>
  );
};

export default FormAddSales;