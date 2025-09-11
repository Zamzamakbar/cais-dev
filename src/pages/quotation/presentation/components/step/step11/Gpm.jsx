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
    <div className="overflow-hidden border border-gray-500 rounded-lg">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-green-100 text-gray-500 text-start text-sm">
            <th className="p-2">KETERANGAN</th>
            <th className="border-x p-2">HPP</th>
            <th className="p-2">HARGA JUAL</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(data.HPP).map((key) => (
            <tr className="border-t text-gray-500 text-start" key={key}>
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