import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";

function AddressSection({ formData, onChange }) {
  return (
    <section>
     <Label htmlFor="alamat_perusahaan" text="Alamat Perusahaan" />
      <InputField
        as="textarea"
        name="alamat_perusahaan"
        value={formData.alamat_perusahaan}
        onChange={onChange}
        className="w-full border rounded px-3 py-2 text-sm h-28"
        placeholder="Masukkan alamat perusahaan"
      />
    </section>
  );
}

export default AddressSection;
