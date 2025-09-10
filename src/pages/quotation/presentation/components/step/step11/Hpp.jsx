const Hpp=()=>{
    return(
        <div className="overflow-hidden rounded-xl border border-gray-500">
            <table className="w-full text-sm text-gray-500">
              <thead>
                <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                  <th colSpan="7" className="py-1">
                    HARGA POKOK BIAYA
                  </th>
                </tr>
                <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                  <th colSpan="7" className="py-1">
                    PT ARAH ENVIRONMENTAL ( PROVISI = 12 )
                  </th>
                </tr>
                <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                    
                  <th colSpan="4" className="py-1 px-3 text-right">
                    MIGRASI-PT ARAH ENVIRONMENTAL - DIRECT LABOUR - KOTA
                    YOGYAKARTA
                  </th>
                </tr>
                <tr className="bg-green-100 text-sm text-gray-500 font-semibold">
                  <th rowSpan="2" className="pl-2 text-center py-1 w-[3%]">NO.</th>
                  <th className="text-center border-b border-green-500 py-1 w-[30%]">
                    STRUCTURE
                  </th>
                  <th className="border-b-1 border-green-500"></th>
                  
                  <th colSpan="2" className="text-center border-b-1 border-green-500 py-1 w-[30%]">
                    HELPER
                  </th>
                </tr>
                <tr className="bg-green-100 text-sm text-gray-500 font-semibold">
                  
                  
                  <th className="border-b border-green-200 text-center py-1">
                    JUMLAH HEAD COUNT ( PERSONIL )
                  </th>
                  <th className="text-center py-1 border-x  w-[5%]">%</th>
                  <th className="text-center py-1">1</th>
                </tr>
              </thead>
               <tbody>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">1</td>
              <td className="py-2">Gaji Pokok</td>
              <td></td>
              <td className="text-right pr-2">Rp. 2.655.041,81 <i className="fas fa-pencil-alt text-yellow-400 ml-1"></i></td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">2</td>
              <td className="py-2">
                Tunjangan Hari Raya <strong>( Diprovisikan )</strong>
              </td>
              <td></td>
              <td className="text-right pr-2">Rp. 221.253,48 <i className="fas fa-pencil-alt text-yellow-400 ml-1"></i></td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">3</td>
              <td className="py-2">
                Kompensasi <strong>( Diprovisikan )</strong>
              </td>
              <td></td>
              <td className="text-right pr-2">Rp. 221.253,48 <i className="fas fa-pencil-alt text-yellow-400 ml-1"></i></td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">4</td>
              <td className="py-2">
                Tunjangan Hari Libur Nasional <strong>( Flat )</strong>
              </td>
              <td></td>
              <td className="text-right pr-2">Rp. 136.156,00 <i className="fas fa-pencil-alt text-yellow-400 ml-1"></i></td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">5</td>
              <td className="py-2">BPJS Kesehatan</td>
              <td className="text-center">4,00%</td>
              <td className="text-right pr-2">Rp. 106.201,67</td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">5</td>
              <td className="py-2">BPJS Ketenagakerjaan</td>
              <td className="text-center">7,27%</td>
              <td className="text-right pr-2">
                Rp. 193.021,54 <i className="fas fa-search text-sky-600 ml-1"></i>
              </td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">6</td>
              <td className="py-2">Provisi Seragam</td>
              <td></td>
              <td className="text-right pr-2">Rp. 60.309,75</td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">7</td>
              <td className="py-2">Provisi Peralatan</td>
              <td></td>
              <td className="text-right pr-2">Rp. 0,00</td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">8</td>
              <td className="py-2">Overhead Cost</td>
              <td></td>
              <td className="text-right pr-2">Rp. 0,00</td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">9</td>
              <td className="py-2">
                Bunga Bank ( Lebih Dari 7 Hari )
              </td>
              <td className="text-center">
                0 % <i className="fas fa-pencil-alt text-yellow-400 ml-1"></i>
              </td>
              <td className="text-right pr-2">Rp. 0,00</td>
            </tr>
            <tr className="border border-gray-300 text-sm">
              <td className="pl-2 py-2 text-left">10</td>
              <td className="py-2">Insentif</td>
              <td className="text-center">
                0 % <i className="fas fa-pencil-alt text-yellow-400 ml-1"></i>
              </td>
              <td className="text-right pr-2">Rp. 0,00</td>
            </tr>
             <tr className="bg-green-100 border-y border-gray-300">
          <td colspan="2" className="text-sm text-gray-700 pl-6 py-2 text-end">Total Biaya per Personil</td>
          <td></td>
          <td className="text-right pr-2 text-gray-700 text-sm">Rp. 3.593.237,74</td>
        </tr>
        <tr className="bg-white border-y border-gray-300">
          <td colspan="2" className="text-end text-sm text-gray-600  py-2">Sub Total Biaya All Personil</td>
          <td></td>
          <td className="text-right pr-2 text-gray-600 text-sm ">Rp. 3.593.237,74</td>
        </tr>
        <tr className="bg-green-100 border-y border-gray-300">
          <td colspan="2" className="text-sm text-gray-700 pl-6 py-2 text-end">Total Sebelum Management Fee</td>
          <td></td>
          <td className="text-end pr-2 text-gray-700 text-sm">Rp. 3.593.237,74</td>
        </tr>
        <tr className="bg-white border-y border-gray-300">
          <td colSpan="2" className="text-right text-sm text-gray-600 pl-6 py-2">Management Fee (MF) <span className="text-red-500 text-sm">*dari Total Semua (Upah, tunjangan, kaporlap, dll.)</span></td>
          <td className="text-center text-sm text-gray-600 ">8 %</td>
          <td className="text-right pr-2 text-gray-600 text-sm ">Rp. 287.459,02</td>
        </tr>
        <tr className="bg-green-100 border-y border-gray-300">
          <td colspan="2" className="text-sm text-gray-700 pl-6 py-2 text-end">Grand Total Sebelum Pajak</td>
          <td></td>
          <td className="text-right pr-2 text-gray-700 text-sm">Rp. 3.880.696,76</td>
        </tr>
        <tr className="bg-white border-y border-gray-300">
          <td colspan="2" className="text-sm text-gray-700 text-end py-2">Dasar Pengenaan Pajak</td>
          <td></td>
          <td className="text-right pr-2 text-gray-700 text-sm">Rp. 263.504,10</td>
        </tr>
        <tr className="bg-white border-y border-gray-300">
          <td colSpan="2" className="text-right text-sm text-gray-600 pl-6 py-2 ">PPN <span className="text-red-600 text-sm">*dari management fee</span></td>
          <td className="text-center text-sm text-gray-600 ">12 %</td>
          <td className="text-right pr-2 text-gray-600 text-sm ">Rp. 31.620,49</td>
        </tr>
        <tr className="bg-white border-y border-gray-300">
          <td colSpan="2" className="text-right text-sm text-gray-600 pl-6 py-2 ">PPh <span className="text-red-600 text-sm">*dari management fee</span></td>
          <td className="text-center text-sm text-gray-600 ">-2 %</td>
          <td className="text-right pr-2 text-gray-600 text-sm ">Rp. -5.749,18</td>
        </tr>
        <tr className="bg-green-100 border-y border-gray-300">
          <td colspan="2" className="text-sm text-gray-700 pl-6 py-2 text-end">TOTAL INVOICE</td>
          <td></td>
          <td className="text-right pr-2 text-gray-700 text-sm">Rp. 3.906.568,07</td>
        </tr>
        <tr className="bg-green-100">
          <td colspan="2" className="text-sm text-gray-700 pl-6 py-2 text-end">PEMBULATAN</td>
          <td></td>
          <td className="text-right pr-2 text-gray-700 text-sm">Rp. 3.907.000,00</td>
        </tr>
          </tbody>
            </table>
          </div>
    );
}
export default Hpp;