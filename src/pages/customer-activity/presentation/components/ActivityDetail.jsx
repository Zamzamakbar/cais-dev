// src/components/ActivityDetail.jsx

import React from "react";
import { formatDate } from "../../../../utils/helpers";
import Label from "../../../../shared/presentation/components/text/Label";
import InputField from "../../../../shared/presentation/components/field/Input";
function ActivityDetail({ item }) {
  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Tanggal Realisasi */}
        {item.tgl_realisasi && (
          <div className="bg-white p-3  dark:bg-gray-700 rounded-md shadow-sm">
            <Label htmlFor="tgl-realisasi">Tanggal Realisasi</Label>
            <InputField
              id="tgl-realisasi"
              value={formatDate(item.tgl_realisasi)}
              readOnly
            />
          </div>
        )}
        {/* Jam Realisasi */}
        {item.jam_realisasi && (
          <div className="bg-white  dark:bg-gray-700 p-3 rounded-md shadow-sm">
            <Label htmlFor="jam-realisasi">Jam Realisasi</Label>
            <InputField
              id="jam-realisasi"
              value={item.jam_realisasi}
              readOnly
            />
          </div>
        )}
        {/* Durasi (Start, End, Durasi) - Updated to use Label and InputField */}
        {(item.start || item.end || item.durasi) && (
          <div className="bg-white dark:bg-gray-700 p-3 rounded-md shadow-sm">
            <Label>Durasi</Label>
            {/* Menggunakan flexbox untuk tata letak horizontal */}
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              {item.start && (
                <div className="flex-1">
                  <Label>Start</Label>
                  <InputField value={item.start} readOnly />
                </div>
              )}
              {item.end && (
                <div className="flex-1">
                  <Label>End</Label>
                  <InputField value={item.end} readOnly />
                </div>
              )}
              {item.durasi && (
                <div className="flex-1">
                  <Label>Durasi</Label>
                  <InputField value={item.durasi} readOnly />
                </div>
              )}
            </div>
          </div>
        )}
        {/* Informasi Kontak (Penerima, Email) */}
        {(item.penerima || item.email) && (
          <div className="bg-white  dark:bg-gray-700 p-3 rounded-md shadow-sm">
            <Label>Informasi Kontak</Label>
            <div className="font-medium text-gray-800">
              {item.penerima && (
                <div className="mb-2">
                  <Label>Penerima</Label>
                  <InputField value={item.penerima} readOnly />
                </div>
              )}
              {item.email && (
                <div>
                  <Label>Email</Label>
                  <InputField value={item.email} readOnly />
                </div>
              )}
            </div>
          </div>
        )}
        {/* Jenis Visit */}
        {item.jenis_visit && (
          <div className="bg-white  dark:bg-gray-700 p-3 rounded-md shadow-sm">
            <Label htmlFor="jenis-visit">Jenis Visit</Label>
            <InputField id="jenis-visit" value={item.jenis_visit} readOnly />
          </div>
        )}
        {/* Notulen/Catatan */}
        {item.notulen && (
          <div className="bg-white dark:bg-gray-700 p-3 rounded-md shadow-sm">
            <Label htmlFor="notulen">Notulen</Label>
            <InputField
              type="textarea"
              id="notulen"
              value={item.notulen}
              readOnly
              className="form-textarea w-full h-24 rounded-md shadow-sm border-gray-300 bg-gray-100 px-3 py-2"
            />
          </div>
        )}
        {/* Bukti Foto */}
        {item.link_bukti_foto && (
          <div className="bg-white dark:bg-gray-700 p-3 rounded-md shadow-sm">
            <Label>Bukti Foto</Label>
            <a
              href={item.link_bukti_foto}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline flex items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Lihat Bukti
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityDetail;
