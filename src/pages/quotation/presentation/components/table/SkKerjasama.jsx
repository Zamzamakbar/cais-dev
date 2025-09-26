const SkKerjasamaTable = ({ points, schedule }) => {
    return (
        <table className="w-full dark:bg-gray-300">
        <thead>
          <tr className="bg-green-100 dark:bg-green-800 border-b border-gray-500 text-slate-800 dark:text-gray-100 font-semibold text-sm">
            <th className=" p-2">NO.</th>
            <th className="border-x border-gray-500 p-2">PERJANJIAN</th>
            <th className=" p-2">AKSI</th>
          </tr>
        </thead>
        <tbody>
          {points.map((point, index) => (
            <tr key={index} className="hover:bg-indigo-50 border-t text-gray-600 text-sm">
              <td className=" text-center p-2">{index + 1}</td>
              <td className=" border-x p-2">{point}</td>
              <td className=" p-2 flex justify-end space-x-2">
                <button className="bg-yellow-400 text-white px-2 py-1 rounded">✏️</button>
                <button className="bg-red-500 text-white px-2 py-1 rounded">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
};
export default SkKerjasamaTable;