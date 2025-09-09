function BranchSection({ formData, onChange }) {
  return (
    <section>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Wilayah (Branch) <span className="text-red-500">*</span>
          </label>
          <select
            name="branch"
            value={formData.branch}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
            <option value="1">Surabaya</option>
            <option value="2">Bandung</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Telepon Perusahaan
          </label>
          <input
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
