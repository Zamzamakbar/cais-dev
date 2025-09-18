const HeadCountTable = () => {
    return (
        <table className="w-full text-slate-800 text-sm">
          <thead>
            <tr className="border-b border-gray-300 bg-green-100 dark:bg-green-800 dark:text-white text-center font-semi-bold">
              <th className="py-3 md:text-left md:px-6">KEBUTUHAN</th>
              <th className="py-3 md:text-left md:px-6 border-x border-gray-300">NAMA POSISI/JABATAN KARYAWAN</th>
              <th className="py-3 md:px-6 border-x border-gray-300">JUMLAH HEADCOUNT</th>
              <th className="py-3 md:px-6">AKSI</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300 dark:bg-gray-100">
            <tr className="border-t border-gray-600">
              <td className="py-4 text-center md:text-left md:px-6 font-normal uppercase">LABOUR SUPPLY</td>
              <td className="py-4 text-center md:text-left md:px-6 font-normal">Account Payable Clerk</td>
              <td className="py-4 text-center md:px-6 font-normal">5</td>
              <td className="py-4 text-center md:px-6">
                <button
                  type="button"
                  className="bg-red-500 hover:bg-red-600 text-white rounded-md px-3 py-1"
                  aria-label="Delete row"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
    );
}
export default HeadCountTable;