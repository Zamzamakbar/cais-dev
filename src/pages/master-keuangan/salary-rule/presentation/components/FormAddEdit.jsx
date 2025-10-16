import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import DayPicker from "../../../../../shared/presentation/components/field/DayPicker";
import Button from "../../../../../shared/presentation/components/button/Button";


const FormAddEdit = ({ title, formData, onInputChange, onSubmit, onClose, }) => {


  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">{title}</div>
      <div className="grid grid-cols-2 gap-4 flex items-center">
        <div className="col-span-2">
          <Label>Nama Salary</Label>
          <InputField
            type="text"
            name="nama_salary_rule"
            value={formData?.nama_salary_rule || ""}
            onChange={onInputChange}

            required

          />
        </div>
        <div>
          <Label>Cut Off</Label>
          <div className="grid grid-cols-3 gap-2 flex items-center">
            <DayPicker
              name="cutoff_awal"
              value={formData?.cutoff_awal || ""}
              onChange={onInputChange}
              placeHolder="Awal"
              required

            />
            <span className="text-center"> s/d </span>
            <DayPicker
            name="cutoff_akhir"
              value={formData?.cutoff_akhir || ""}
              onChange={onInputChange}
              placeHolder="Akhir"
              required

            />
          </div>
        </div>
        <div>
          <Label>Check Absen</Label>
          <div className="grid grid-cols-3 gap-2 flex items-center">
            <DayPicker
              name="crosscheck_absen_awal"
              value={formData?.crosscheck_absen_awal || ""}
              onChange={onInputChange}
              placeHolder="Awal"
              required

            />
            <span className="text-center"> s/d </span>
            <DayPicker
              name="crosscheck_absen_akhir"
              value={formData?.crosscheck_absen_akhir || ""}
              onChange={onInputChange}
              placeHolder="Akhir"
              required

            />
          </div>
        </div>
        <div>
          <Label>Pengiriman Invoice</Label>
          <div className="grid grid-cols-3 gap-2 flex items-center">
            <DayPicker
              name="pengiriman_invoice_awal"
              value={formData?.pengiriman_invoice_awal || ""}
              onChange={onInputChange}
              placeHolder="Awal"
              required

            />
            <span className="text-center"> s/d </span>
            <DayPicker
              name="pengiriman_invoice_akhir"
              value={formData?.pengiriman_invoice_akhir || ""}
              onChange={onInputChange}
              placeHolder="Akhir"
              required

            />
          </div>
        </div>
        <div>
          <Label>Invoice Diterima</Label>
          <div className="grid grid-cols-3 gap-2 flex items-center">
            <DayPicker
              name="perkiraan_invoice_diterima_awal"
              value={formData?.perkiraan_invoice_diterima_awal || ""}
              onChange={onInputChange}
              placeHolder="Awal"
              required

            />
            <span className="text-center"> s/d </span>
            <DayPicker
            name="perkiraan_invoice_diterima_akhir"
              value={formData?.perkiraan_invoice_diterima_akhir || ""}
              onChange={onInputChange}
              placeHolder="Akhir"
              required

            />
          </div>
        </div>
        <div>
          <Label>Pembayaran Invoice</Label>
          <DayPicker
            name="pembayaran_invoice"
            value={formData?.tgl_pembayaran_invoice || ""}
            onChange={onInputChange}
            required

          />
        </div>


        <div>
          <Label>Rilis Payroll</Label>
          <DayPicker
            name="rilis_payroll"
            value={formData?.tgl_rilis_payroll || ""}
            onChange={onInputChange}
            required

          />
        </div>

      </div>

      <div className="flex justify-end space-x-4">
        <Button
          variant="secondary"
          rounded="lg"
          size="md"
          onClick={onClose}

        >
          Batal
        </Button>
        <Button
          variant="success"
          rounded="lg"
          size="md"
          type="submit"

        >
          {title.includes("Lihat") ? "Update" : "Simpan"}
        </Button>
      </div>
    </form>
  );
};

export default FormAddEdit;