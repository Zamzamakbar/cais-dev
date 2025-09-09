function FormFooter() {
  return (
    <div className="flex justify-center gap-3 border-t px-6 py-4 bg-gray-50">
      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Simpan
      </button>
      <button
        type="reset"
        className="bg-yellow-400 text-white px-4 py-2 rounded hover:bg-yellow-500"
      >
        Reset
      </button>
      <button
        type="button"
        onClick={() => window.history.back()}
        className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
      >
        Kembali
      </button>
    </div>
  );
}

export default FormFooter;
