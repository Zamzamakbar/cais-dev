import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";

function NeedsSection({ formData, onChange }) {
  const kebutuhanList = [
    { id: 1, nama: "Internet Dedicated" },
    { id: 2, nama: "VPN" },
    { id: 3, nama: "Cloud" },
    { id: 4, nama: "help" },
  ];

  return (
    <section>
      <h6 className="font-semibold mb-3">2.Kebutuhan Leads</h6>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="platform" text="Platform" />
          <select
            name="platform"
            value={formData.platform}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
            <option value="web">Website</option>
            <option value="ads">Iklan</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Kebutuhan <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-col gap-2 mt-1">
            {kebutuhanList.map((item) => (
              <Label key={item.id} className="flex items-center gap-2 text-sm">
                <InputField
                  type="checkbox"
                  name="kebutuhan"
                  value={item.id}
                  checked={
                    Array.isArray(formData.kebutuhan) &&
                    formData.kebutuhan.includes(String(item.id))
                  }
                  onChange={onChange}
                  className="h-4 w-4"
                />

                {item.nama}
              </Label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NeedsSection;
