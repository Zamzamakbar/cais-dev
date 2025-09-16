import React from 'react';

function LeadsActivityCard({ activity }) {
  return (
    <div className="card shadow-md rounded-lg p-6">
      <h5 className="text-xl font-semibold mb-4">Leads Activity</h5>
      <ul className="timeline">
        {activity.map((item, index) => (
          <li key={index} className="timeline-item">
            <span className="timeline-point timeline-point-info"></span>
            <div className="timeline-event pb-1">
              <h6 className="font-bold">{item.tipe}</h6>
              <small className="text-muted">{item.stgl_activity}</small>
              <p className="text-gray-600 mt-2">
                Nomor: <b className="font-bold">{item.nomor}</b>
                <br />
                oleh: {item.created_by}
                <br />
                pada: {item.screated_at}
                <br />
                keterangan: <b className="font-bold">{item.notes}</b>
              </p>
              <div className="mt-2">
                <a href={`/customer-activity/${item.id}`} className="btn btn-sm btn-outline-info">
                  Selengkapnya
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LeadsActivityCard;