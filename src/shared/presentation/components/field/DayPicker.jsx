import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar } from "lucide-react";

const DayPicker = ({ name, value, onChange, placeHolder = "Pilih Tanggal", className = "w-full", disabled = false }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Sinkronkan selectedDate dengan value prop saat value berubah
  useEffect(() => {
    console.log("DayPicker value received:", value, "for name:", name);
    if (value && !isNaN(value) && parseInt(value) >= 1 && parseInt(value) <= 31) {
      // Jika value adalah angka tanggal yang valid (1-31), gunakan tanggal saat ini dengan hari yang sesuai
      const today = new Date();
      const newDate = new Date(today.setDate(parseInt(value)));
      setSelectedDate(newDate);
    } else {
      setSelectedDate(null); // Reset jika value tidak valid
    }
  }, [value]);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    const day = date ? date.getDate().toString() : ""; // Hanya ambil angka tanggal (1-31)
    onChange({
      target: { name, value: day },
    });
  };

  // Custom render untuk menyembunyikan nama hari dan hanya menampilkan tanggal
  const renderDayContents = (day, date) => {
    return <span>{date.getDate()}</span>; // Hanya tampilkan angka tanggal
  };

  return (
   
      <div className="relative">
        <DatePicker
          selected={selectedDate}
          onChange={handleDateChange}
          customInput={
            <div className={`flex items-center px-4 py-2 border border-gray-300 rounded-lg bg-white shadow-sm cursor-pointer hover:border-blue-500 transition duration-200 ease-in-out disabled:bg-gray-100 disabled:cursor-not-allowed ${className}`}>
              <span className="flex-grow text-gray-700">
                {selectedDate ? selectedDate.getDate() : placeHolder}
              </span>
              <Calendar className="text-gray-500" size={18} />
            </div>
          }
          shouldCloseOnSelect={true}
          disabled={disabled}
          dateFormat="dd"
          renderDayContents={renderDayContents} // Hanya tampilkan angka tanggal di kalender
          wrapperClassName="w-full"
          popperClassName="z-50"
          calendarClassName="border-none bg-white shadow-lg rounded-lg p-4"
          dayClassName={(date) =>
            date.toDateString() === new Date().toDateString()
              ? "bg-blue-100 rounded-full text-blue-800 font-semibold"
              : ""
          }
          monthClassName={() => "text-gray-800 hover:bg-gray-100 rounded-full hidden"} // Sembunyikan bulan
        />
        <style jsx global>{`
          .react-datepicker {
            padding: 0.7rem;
            border-radius: 1rem;
          }
          .react-datepicker__month-container {
            width: 280px;
            background: white;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .react-datepicker__header {
            background-color: #030390ff;
            color: white;
            border-radius: 0.5rem 0.5rem 0 0;
            display: none; // Sembunyikan header (termasuk nama hari dan bulan)
          }
          .react-datepicker__current-month {
            color: white;
            display: none; // Sembunyikan nama bulan
          }
          .react-datepicker__day--selected,
          .react-datepicker__day--keyboard-selected {
            background-color: #3b82f6 !important;
            color: white !important;
            border-radius: 100%;
          }
          .react-datepicker__day--today {
            background-color: #bffee4ff;
            border-radius: 100%;
          }
          .react-datepicker__day {
            cursor: pointer;
            margin: 6px;
            border-radius: 100%;
            transition: background-color 0.2s ease-in-out;
          }
          .react-datepicker__day:hover {
            background-color: #0a1a38ff;
            border-radius: 100%;
          }
          .react-datepicker__day-name {
            display: none; // Sembunyikan nama hari di kalender
          }
          .react-datepicker__navigation {
            margin-top: 0.8rem;
            margin-left: 2rem;
            margin-right: 2rem;
            display: none;
          }
        `}</style>
      </div>
    
  );
};

export default DayPicker;