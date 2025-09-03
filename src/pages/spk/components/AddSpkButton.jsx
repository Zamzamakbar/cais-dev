import React from "react";

function SubmitButton() {
  return (
    <div className="flex justify-end mt-6">
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md shadow"
      >
        BUAT SPK →
      </button>
    </div>
  );
}

export default SubmitButton;
