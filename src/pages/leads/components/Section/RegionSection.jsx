function RegionSection({ formData, onChange }) {
  return (
    <section>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Benua <span className="text-red-500">*</span>
          </label>
          <select
            name="benua"
            value={formData.benua}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
            <option value="1">Asia</option>
            <option value="2">Eropa</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Negara <span className="text-red-500">*</span>
          </label>
          <select
            name="negara"
            value={formData.negara}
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

export default RegionSection;
