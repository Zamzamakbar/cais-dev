import React, { useEffect, useState } from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import InputField from "../../../../../shared/presentation/components/field/Input";

// Helper function to calculate duration in hours and minutes
const calculateDuration = (startTime, endTime) => {
  if (!startTime || !endTime) {
    return "";
  }
  const start = new Date(`2000/01/01 ${startTime}`);
  const end = new Date(`2000/01/01 ${endTime}`);
  if (end < start) {
    end.setDate(end.getDate() + 1);
  }

  const totalMinutes = Math.floor((end.getTime() - start.getTime()) / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${hours} jam ${minutes} menit`;
};

function ActivityTelepon({ formData, handleChange }) {
  const [duration, setDuration] = useState("");

  useEffect(() => {
    const calculatedDuration = calculateDuration(formData.start, formData.end);
    setDuration(calculatedDuration);
  }, [formData.start, formData.end]);

  return (
    <>
      {/* Kolom Tanggal */}
      <div className="mt-4">
        <Label className="block text-sm font-medium text-gray-700">
          Tanggal <span className="text-red-500">*</span>
        </Label>
        <InputField
          type="date"
          name="tgl_realisasi_telepon"
          value={formData.tgl_realisasi_telepon || ""}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border border-gray-300 p-2  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {/* Kolom Pembungkus untuk Start & End */}
        <div className="grid grid-cols-2 gap-4">
          {/* Label dan Input untuk Start */}
          <div>
            <Label className="block text-sm font-medium text-gray-700">
              Start <span className="text-red-500">*</span>
            </Label>
            <InputField
              type="time"
              name="start"
              value={formData.start || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 rounded-md b">
          {/* Label dan Input untuk End */}
          <div>
            <Label className="block text-sm font-medium text-gray-700">
              End <span className="text-red-500">*</span>
            </Label>
            <InputField
              type="time"
              name="end"
              value={formData.end || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md  border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* Kolom Durasi */}
      <div className="mt-4">
        <Label className="block text-sm font-medium text-gray-700">
          Durasi
        </Label>
        <InputField
          type="text"
          name="durasi"
          readOnly
          value={duration}
          className="mt-1 block w-full rounded-md border border-gray-300 p-2 bg-gray-100  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
    </>
  );
}

export default ActivityTelepon;
