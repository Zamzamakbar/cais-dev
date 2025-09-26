import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";

function DetailSection({ formData, onChange }) {
  return (
    <section>
      <Label htmlFor="detail_leads" text="Detail  Leads" />
      <InputField
        as="textarea"
        name="detail_leads"
        value={formData.detail_leads}
        onChange={onChange}
        className="w-full border rounded px-3 py-2 text-sm h-28"
        placeholder="Tuliskan detail kebutuhan leads..."
      />

      <p className="text-sm text-gray-500 mt-3">
        <span className="text-red-500">*</span> Wajib diisi
      </p>
    </section>
  );
}

export default DetailSection;
