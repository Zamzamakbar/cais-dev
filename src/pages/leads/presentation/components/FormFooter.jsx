import BackButton from "../../../../shared/presentation/components/button/BackButton";
import SubmitButton from "../../../../shared/presentation/components/button/SubmitButton";

function FormFooter() {
  return (
    <div className="flex justify-center gap-3 border-t px-6 py-4 bg-gray-50">
      <SubmitButton>Simpan</SubmitButton>
      <button
        type="reset"
        className="bg-yellow-400 text-white px-4 py-2 rounded hover:bg-yellow-500"
      >
        Reset
      </button>
      <BackButton />
    </div>
  );
}

export default FormFooter;
