function CompanyInfoSection({ formData, onChange }) {
  return (
    <section>
      <h6 className="font-semibold mb-3">1. Informasi Perusahaan</h6>

      {/* Grup Perusahaan */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Grup Perusahaan
        </label>
        <select
          name="perusahaan_group_id"
          value={formData.perusahaan_group_id}
          onChange={onChange}
          className="w-full border rounded px-3 py-2 text-sm"
        >
          <option value="">- Pilih Grup -</option>
          <option value="1">Grup A</option>
          <option value="2">Grup B</option>
          <option value="__new__">+ Tambah Grup Baru</option>
        </select>
        {formData.perusahaan_group_id === "__new__" && (
          <input
            type="text"
            name="new_nama_grup"
            placeholder="Masukkan nama grup baru"
            className="mt-2 w-full border rounded px-3 py-2 text-sm"
          />
        )}
      </div>

      {/* Nama Perusahaan */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Nama Perusahaan <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="nama_perusahaan"
          value={formData.nama_perusahaan}
          onChange={onChange}
          className="w-full border rounded px-3 py-2 text-sm"
        />
      </div>
    </section>
  );
}

export default CompanyInfoSection;
