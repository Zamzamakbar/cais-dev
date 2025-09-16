import { formatDate } from "../../../../utils/helpers";


function ActivityDetail  ({ item }) {
  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {item.tgl_realisasi && (
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-sm text-gray-500">Tanggal Realisasi</div>
            <div className="font-medium text-gray-800">{formatDate(item.tgl_realisasi)}</div>
          </div>
        )}
        {item.jam_realisasi && (
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-sm text-gray-500">Jam Realisasi</div>
            <div className="font-medium text-gray-800">{item.jam_realisasi}</div>
          </div>
        )}
        {(item.start || item.end || item.durasi) && (
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-sm text-gray-500">Durasi</div>
            <div className="font-medium text-gray-800">
              {item.start && <div>Start: {item.start}</div>}
              {item.end && <div>End: {item.end}</div>}
              {item.durasi && <div>Durasi: {item.durasi}</div>}
            </div>
          </div>
        )}
        {(item.penerima || item.email) && (
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-sm text-gray-500">Informasi Kontak</div>
            <div className="font-medium text-gray-800">
              {item.penerima && <div>Penerima: {item.penerima}</div>}
              {item.email && <div>Email: {item.email}</div>}
            </div>
          </div>
        )}
        {item.jenis_visit && (
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-sm text-gray-500">Jenis Visit</div>
            <div className="font-medium text-gray-800">{item.jenis_visit}</div>
          </div>
        )}
        {item.link_bukti_foto && (
          <div className="bg-white p-3 rounded-md shadow-sm">
            <div className="text-sm text-gray-500">Bukti Foto</div>
            <a
              href={item.link_bukti_foto}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Lihat Bukti
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityDetail;