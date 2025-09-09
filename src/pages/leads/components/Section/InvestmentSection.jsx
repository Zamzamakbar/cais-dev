function InvestmentSection({ formData, onChange }) {
  return (
    <section>
      <h6 className="font-semibold mb-3">PMA / PMDN</h6>
      <select
        name="pma"
        value={formData.pma}
        onChange={onChange}
        className="w-full border rounded px-3 py-2 text-sm"
      >
        <option value="">- Pilih data -</option>
        <option value="PMA">PMA</option>
        <option value="PMDN">PMDN</option>
      </select>
    </section>
  );
}

export default InvestmentSection;
