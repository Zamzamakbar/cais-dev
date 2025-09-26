import Label from "../../../../../shared/presentation/components/text/Label";

function InvestmentSection({ formData, onChange }) {
  return (
    <section>
     <Label htmlFor="pma" text="PMA/PMDN" />
      <select
        id="pma"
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
