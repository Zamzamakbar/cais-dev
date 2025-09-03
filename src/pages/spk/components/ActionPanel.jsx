import React from "react";

function ActionPanel() {
  return (
    <aside className="bg-white rounded-xl shadow-lg w-full max-w-xs p-6 flex flex-col">
      <div className="flex justify-between items-center mb-6 text-slate-600 text-sm font-normal">
        <span>Action</span>
        <button className="text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-300 rounded">
          <i className="fas fa-ellipsis-v text-lg"></i>
        </button>
      </div>
      <div className="h-1 w-full bg-white rounded shadow-[0_2px_8px_rgba(0,0,0,0.12)] mb-6"></div>

      <button className="w-full mb-3 py-3 rounded-md bg-lime-400 hover:bg-lime-500 text-white font-semibold text-sm flex justify-center items-center gap-2">
        LIHAT SPK <i className="fas fa-download"></i>
      </button>
      <button className="w-full mb-3 py-3 rounded-md bg-sky-400 hover:bg-sky-500 text-white font-semibold text-sm flex justify-center items-center gap-2">
        <span>→</span> CREATE PKS
      </button>
      <button className="w-full py-3 rounded-md bg-slate-600 hover:bg-slate-700 text-white font-semibold text-sm flex justify-center items-center gap-2">
        KEMBALI <span>←</span>
      </button>
    </aside>
  );
}

export default ActionPanel;
