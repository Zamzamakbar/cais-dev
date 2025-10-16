import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar } from "lucide-react";

const CalenderPicker = ({ name, value, onChange, disabled = false }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Parsing value dari format "DD-MM-YYYY" ke Date object
  useEffect(() => {
    if (value) {
      const [day, month, year] = value.split("-");
      const parsedDate = new Date(`${year}-${month}-${day}`);
      if (!isNaN(parsedDate.getTime())) {
        setSelectedDate(parsedDate);
      } else {
        console.warn(`Invalid date format for value: ${value}. Expected DD-MM-YYYY`);
        setSelectedDate(null);
      }
    } else {
      setSelectedDate(null);
    }
  }, [value]);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    if (date) {
      const formattedDate = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }).split("/").join("-"); // Format DD-MM-YYYY
      onChange({
        target: { name, value: formattedDate },
      });
    } else {
      onChange({
        target: { name, value: "" },
      });
    }
  };

  return (
    <div>
      <div className="relative">
        <DatePicker
          selected={selectedDate}
          onChange={handleDateChange}
          customInput={
            <div className="flex items-center w-full px-4 py-2 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-blue-500 transition duration-200 ease-in-out shadow-sm disabled:bg-gray-100 disabled:cursor-not-allowed">
              <span className="flex-grow text-gray-700">
                {selectedDate
                  ? selectedDate.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })
                  : "Pilih Tanggal"}
              </span>
              <Calendar className="text-gray-500" size={18} />
            </div>
          }
          shouldCloseOnSelect={true}
          disabled={disabled}
          dateFormat="dd MMMM yyyy"
          wrapperClassName="w-full"
          popperClassName="z-50"
          calendarClassName="border-none bg-white shadow-lg rounded-lg p-4"
          dayClassName={(date) =>
            date.toDateString() === new Date().toDateString()
              ? "bg-blue-100 rounded-full text-blue-800 font-semibold"
              : ""
          }
          monthClassName={() => "text-gray-800 hover:bg-gray-100 rounded-full"}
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
          }
          .react-datepicker__current-month {
            color: white;
          }
          .react-datepicker__day--selected,
          .react-datepicker__day--keyboard-selected {
            background-color: #3b82f6 !important;
            color: white;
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
            color: #109a6cff;
            margin-left: 9px;
          }
          .react-datepicker__navigation {
            margin-top: 0.8rem;
            margin-left: 2rem;
            margin-right: 2rem;
          }
        `}</style>
      </div>
    </div>
  );
};

export default CalenderPicker;