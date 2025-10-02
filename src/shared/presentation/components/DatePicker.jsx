import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

function CustomDatePicker({ id,name,value, onChange }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
      id={id}
      name={name}
        value={value}
        sx={{ borderRadius: "8px !important" }}
        onChange={onChange}
        slotProps={{
          textField: {
            size: "small",
            fullWidth: true,
            sx: {
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px !important", // Sesuai dengan rounded-lg (8px)
                backgroundColor: "#f9fafb", // bg-gray-50
                "& fieldset": {
                  borderColor: "#d1d5db", // border-gray-300
                  borderWidth: 1,
                  borderRadius: "8px !important", // Pastikan outline rounded
                },
                "&:hover fieldset": {
                  borderColor: "#9ca3af", // border-gray-400
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#6366f1", // indigo-600
                  borderWidth: 2,
                },
                "& .MuiOutlinedInput-input": {
                  padding: "8px 12px", // Sesuaikan padding
                },
              },
              "& .MuiInputLabel-root": {
                color: "#6b7280", // text-gray-500
                "&.Mui-focused": {
                  color: "#6366f1", // indigo-600 saat fokus
                },
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderRadius: "8px !important",
              },
              "& .MuiPickersCalendarHeader-switchViewButton, & .MuiPickersDay-root":
                {
                  borderRadius: "8px !important", // Rounded untuk kalender
                },
            },
          },
        }}
      />
    </LocalizationProvider>
  );
}

export default CustomDatePicker;