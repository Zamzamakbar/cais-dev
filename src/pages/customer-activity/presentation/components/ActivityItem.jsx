// import { useState } from 'react';

// import ActivityDetail from './ActivityDetail';
// import { formatDate, timeAgo } from '../../../../utils/helpers';
// import Title from '../../../../shared/presentation/components/Title';
// import Label from '../../../../shared/presentation/components/text/Label';

function ActivityItem({ activity }) {
  const [showDetail, setShowDetail] = useState(false);

  const toggleDetail = () => {
    setShowDetail(!showDetail);
  };

  const tipeBadge = activity.tipe ? (
    <span className="bg-blue-200 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
      {activity.tipe}
    </span>
  ) : (
    '-'
  );

  const statusBadge = activity.status_leads ? (
    <span
      className="text-xs font-semibold px-2 py-1 rounded-full"
      style={{
        backgroundColor: activity.warna_background || '#E5E7EB', // default gray
        color: activity.warna_font || '#111827', // default dark text
      }}
    >
      {activity.status_leads}
    </span>
  ) : (
    '-'
  );

  // return (
  //   <li className="relative pl-8 pb-8 border-l-2 border-gray-200 last:border-l-0">
  //     <div className="absolute top-0 left-[-7px] w-4 h-4 rounded-full bg-white border-2 border-blue-500"></div>
  //     <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg shadow-md transition-shadow hover:shadow-lg">
  //       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
  //         {/* <h4 className="text-xl font-bold text-gray-800">
  //           <strong>{activity.nomor}</strong> - {activity.nama_sales || 'Tidak ada sales'}
  //         </h4> */}
  //         <Title as="h4">
  //           <strong>{activity.nomor}</strong> - {activity.nama_sales || 'Tidak ada sales'}</Title>
  //         <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full">
  //           {activity.created_at
  //             ? timeAgo(activity.created_at)
  //             : formatDate(activity.tgl_activity)}
  //         </span>
  //       </div>

  //       <div className="space-y-4">
  //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  //           <div>
  //             <Label className="block text-sm text-gray-500">Nama Perusahaan</Label>
  //             <span className="block font-medium text-gray-800">{activity.leads?.nama}</span>
  //           </div>
  //           <div>
  //             <Label className="block text-sm text-gray-500">Tanggal Aktivitas</Label>
  //             <span className="block font-medium text-gray-800">
  //               {formatDate(activity.tgl_activity)}
  //             </span>
  //           </div>
  //           <div>
  //             <Label className="block text-sm text-gray-500">Status Leads</Label>
  //             <span className="block font-medium">{statusBadge}</span>
  //           </div>
  //           <div>
  //             <Label className="block text-sm text-gray-500">Tipe Aktivitas</Label>
  //             <span className="block font-medium">{tipeBadge}</span>
  //           </div>
  //           <div>
  //             <Label className="block text-sm text-gray-500">Wilayah</Label>
  //             <span className="block font-medium text-gray-800">{activity.leads?.branch}</span>
  //           </div>
  //           <div>
  //             <Label className="block text-sm text-gray-500">Kebutuhan</Label>
  //             <span className="block font-medium text-gray-800">
  //               {activity.kebutuhan || activity.leads?.kebutuhan || '-'}
  //             </span>
  //           </div>
  //         </div>
  //         <div>
  //           <Label className="block text-sm text-gray-500 mb-1">Keterangan</Label>
  //           <p className="text-gray-800">{activity.keterangan || '-'}</p>
  //         </div>
  //       </div>

  //       <div className="mt-6 flex flex-wrap gap-3">
  //         <button
  //           onClick={toggleDetail}
  //           className={`flex items-center gap-1 py-2 px-4 rounded-md font-medium transition-all ${
  //             showDetail ? 'bg-gray-200 text-gray-700' : 'bg-blue-100 text-blue-700'
  //           } hover:bg-gray-200 hover:text-blue-800`}
  //         >
  //           <svg
  //             className={`w-4 h-4 transition-transform ${showDetail ? 'rotate-180' : 'rotate-0'}`}
  //             fill="currentColor"
  //             viewBox="0 0 20 20"
  //           >
  //             <path
  //               fillRule="evenodd"
  //               d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
  //               clipRule="evenodd"
  //             />
  //           </svg>
  //           <span>{showDetail ? 'Sembunyikan Detail' : 'Detail'}</span>
  //         </button>
  //         <a
  //           href={`/Customer-Activity/view/${activity.nomor}`}
  //           className="flex items-center gap-1 bg-blue-500 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-600 transition"
  //         >
  //           <svg
  //             className="w-4 h-4"
  //             fill="none"
  //             stroke="currentColor"
  //             viewBox="0 0 24 24"
  //             xmlns="http://www.w3.org/2000/svg"
  //           >
  //             <path
  //               strokeLinecap="round"
  //               strokeLinejoin="round"
  //               strokeWidth="2"
  //               d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
  //             ></path>
  //             <path
  //               strokeLinecap="round"
  //               strokeLinejoin="round"
  //               strokeWidth="2"
  //               d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
  //             ></path>
  //           </svg>
  //           Lihat Lengkap
  //         </a>
  //       </div>

  //       {showDetail && (
  //         <div className="mt-6 animate-fadeIn">
  //           <ActivityDetail item={activity} />
  //         </div>
  //       )}
  //     </div>
  //   </li>
  // );
  return(<div> hi</div>)
}

export default ActivityItem;
