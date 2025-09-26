import Label from "../../../../../shared/presentation/components/text/Label";

function LocationSection({ formData, onChange }) {
  return (
    <section>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="provinsi" text="Provinsi" />
          <select
            name="provinsi"
            value={formData.provinsi}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
            <option value="1">Jawa Timur</option>
            <option value="2">Jawa Barat</option>
          </select>
        </div>

        <div>
          <Label htmlFor="kota" text="Kota/Kabupaten" />
          <select
            name="kota"
            value={formData.kota}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <Label htmlFor="kecamatan" text="Kecamatan" />
          <select
            name="kecamatan"
            value={formData.kecamatan}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
          </select>
        </div>

        <div>
          <Label htmlFor="kelurahan" text="Kelurahan" />
          <select
            name="kelurahan"
            value={formData.kelurahan}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default LocationSection;
