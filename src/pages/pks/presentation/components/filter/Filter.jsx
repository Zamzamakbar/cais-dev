import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";

function PksFilter() {
    return (
        <form className="grid grid-cols sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 flex items-end mb-6">
            {/* Field tanggal */}
            {[
                { id: "tanggalDari", label: "Tanggal Dari", type: "date", value: "2025-06-01" },
                { id: "tanggalSampai", label: "Tanggal Sampai", type: "date", value: "2025-09-02" }
            ].map((field) => (
                <div key={field.id} className="flex flex-col text-xs text-slate-800">
                    <Label htmlFor={field.id} text={field.label} />
                    <div className="relative">
                        <InputField
                            type={field.type}
                            id={field.id}
                            name={field.id}
                            defaultValue={field.value}
                            className="rounded-lg"
                            placeHolder="dd/mm/yyyy"
                        />
                    </div>
                </div>
            ))}

                <div  className="flex flex-col text-xs text-slate-800">
                    <Label htmlFor="Status Data" text="Status Data"  />
                    <Options />
                        
                </div>
            

            {/* Tombol Filter full width di bawah */}
            <div className="flex flex-col text-xs mt-4">
                <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-lg px-8 py-2.5 shadow-lg transition-shadow"
                >
                    FILTER
                </button>
            </div>
        </form>
    );
}

export default PksFilter;
