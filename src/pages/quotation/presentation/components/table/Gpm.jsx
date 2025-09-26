import React from 'react';

function Gpm() {
  const data = {
    HPP: {
      Nominal: 'Rp. 3.880.696,76',
      'Total Biaya': 'Rp. 3.593.237,74',
      Margin: 'Rp. 287.459,02',
      GPM: '7,41%',
    },
    'Harga Jual': {
      Nominal: 'Rp. 3.880.696,76',
      'Total Biaya': 'Rp. 3.593.237,74',
      Margin: 'Rp. 287.459,02',
      GPM: '7,41%',
    },
  };

  return (
    <div className="overflow-hidden border border-gray-300  rounded-lg text-sm text-slate-800">
      <table className="w-full dark:bg-gray-200 ">
        <thead className="border-b border-gray-400 bg-green-100 dark:bg-green-800 text-gray-600 dark:text-gray-100 ">
          <tr className="divide-x divide-gray-300  text-start ">
            <th className="p-2">KETERANGAN</th>
            <th className=" p-2">HPP</th>
            <th className="p-2">HARGA JUAL</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-300">
          {Object.keys(data.HPP).map((key) => (
            <tr className="divide-x divide-gray-300 text-start" key={key}>
              <td className=" p-2">{key}</td>
              <td className="p-2">{data.HPP[key]}</td>
              <td className="p-2">{data['Harga Jual'][key]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Gpm;