const SchedulePlan = () => {
  return (
    <table className="w-full  text-gray-600  text-sm">
          <thead className="bg-green-100 dark:bg-green-800 border-b border-gray-300 font-semibold dark:text-white text-center">
            <tr>
              <th className="py-2 px-3">NO.</th>
              <th className="py-2 px-3 border-x border-gray-300">SCHEDULE PLAN</th>
              <th className="py-2 px-3">PERIODE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300 dark:bg-gray-100 dark:text-gray-800">
            {[
              "Cut Off",
              "Crosscheck Absensi",
              "Pengiriman Invoice",
              "Perkiraan Invoice Diterima Pelanggan",
              "Rilis Payroll / Gaji",
            ].map((item, index) => (
              <tr key={index} className="">
                <td className="py-2 px-3 text-center">{index + 1}</td>
                <td className="py-2 px-3 border-x border-gray-300">{item}</td>
                <td className="py-2 px-3"></td>
              </tr>
            ))}
          </tbody>
        </table>
    );
};
export default SchedulePlan;