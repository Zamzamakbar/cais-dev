import InputField from "../../../../shared/presentation/components/field/Input";
import Label from "../../../../shared/presentation/components/text/Label";
import Options from "../../../../shared/presentation/components/option/Option";

function LeadsFilter() {
  return (
    <form className="grid grid-cols sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
      {/* Field tanggal */}
      {[
        {
          id: "tanggalDari",
          label: "Tanggal Dari",
          type: "date",
          value: "2025-06-01",
        },
        {
          id: "tanggalSampai",
          label: "Tanggal Sampai",
          type: "date",
          value: "2025-09-02",
        },
      ].map((field) => (
        <div key={field.id} className="flex flex-col text-xs text-gray-500">
          <Label className={"bold"} htmlFor={field.id} text={field.label} />
          <div className="relative">
            <InputField
              type={field.type}
              id={field.id}
              name={field.id}
              defaultValue={field.value}
              className="border border-gray-300 rounded-md py-2 px-3 pr-10 text-gray-700 text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      ))}

      {["wilayah", "sumber leads", "status"].map((label) => (
        <div key={label} className="flex flex-col text-xs text-gray-500">
          <Label
            className={"bold"}
            htmlFor={label}
            text={label.charAt(0).toUpperCase() + label.slice(1)}
          />
          <Options
            className="border border-gray-300 rounded-md py-2 px-3 text-gray-700 text-sm w-full appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            id={label}
            name={label}
            placeHolder={`Pilih ${label}`}
            options={[
              { value: "option1", label: "Option 1" },
              { value: "option2", label: "Option 2" },
            ]}
          />{" "}
          {/* ✅ Perbaiki: Tambahkan slash di akhir tag */}
        </div>
      ))}

      {/* Tombol Filter full width di bawah */}
      <div className="flex flex-col text-xs mt-4">
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-lg px-8 py-3 shadow-lg transition-shadow"
        >
          FILTER
        </button>
      </div>
    </form>
  );
}

export default LeadsFilter;
