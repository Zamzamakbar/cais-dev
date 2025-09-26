function PicSection({ formData, onChange }) {
  return (
    <section>
      <h6 className="font-semibold mb-3">3.Informasi PIC</h6>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Nama PIC <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="pic"
            value={formData.pic}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Jabatan</label>
          <select
            name="jabatan_pic"
            value={formData.jabatan_pic}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">- Pilih data -</option>
            <option value="1">Manager</option>
            <option value="2">Staff</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nomor Telepon</label>
          <input
            type="number"
            name="no_telp"
            value={formData.no_telp}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            className="w-full border rounded px-3 py-2 text-sm"
          />
        </div>
      </div>
    </section>
  );
}

export default PicSection;
