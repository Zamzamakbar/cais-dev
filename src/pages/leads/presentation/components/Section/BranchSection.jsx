import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";

function BranchSection({ formData, onChange }) {
  return (
    <section>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor={"branch"} text="wilayah" />
          <Options
            id="branch"
            name="branch"
            value={formData.branch}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
            options={[
              { value: "1", label: "Surabaya" },
              { value: "2", label: "Bandung" },
              { value: "3", label: "Jakarta" },
              // Tambahkan data cabang lainnya di sini
            ]}
          />
        </div>

        <div>
          <Label htmlFor="telp_perusahaan" text="Telepon Perusahaan" />
          <InputField
            type="number"
            name="telp_perusahaan"
            value={formData.telp_perusahaan}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          />
        </div>
      </div>
    </section>
  );
}

export default BranchSection;
