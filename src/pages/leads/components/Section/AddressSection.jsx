function AddressSection({ formData, onChange }) {
  return (
    <section>
      <h6 className="font-semibold mb-3">Alamat Perusahaan</h6>
      <textarea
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
