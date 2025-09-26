import InputField from "../../../../../shared/presentation/components/field/Input";

const SiteList = () => {
  return (
    <table className="w-full  text-xs ">
        <thead className="bg-gray-300">
          <tr>
            <th className="p-2">✔</th>
            <th className="p-2 text-left">SPK</th>
            <th className="p-2 text-left">Nama Site</th>
            <th className="p-2 text-left">Kota</th>
            <th className="p-2 text-left">Penempatan</th>
          </tr>
        </thead>
        <tbody className="dark:bg-gray-50">
          <tr className="border-t border-gray-400">
            <td className="p-2 text-center">
              <InputField type="checkbox" width="w-3" height="" defaultChecked />
            </td>
            <td className="p-2">SPK/SN/AAASW-062025-00001</td>
            <td className="p-2">Sanggar Metro - Security - KOTA BANDUNG</td>
            <td className="p-2">KOTA BANDUNG</td>
            <td className="p-2">
              Jl. Sanggar Kencana 10 no 21, jatisari, Bandung
            </td>
          </tr>
        </tbody>
      </table>
  );
};
export default SiteList;