import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
dayjs.extend(customParseFormat);

function CalenderPicker2({ id, name, value, onChange }) {
  
  const parseDate = (dateStr) => {
    if (!dateStr) return null;
   
    let parsed = dayjs(dateStr, "YYYY-MM-DD", true);
    if (!parsed.isValid()) {
      parsed = dayjs(dateStr, "DD-MM-YYYY", true);
    }
    return parsed.isValid() ? parsed : null;
  };

  const parsedValue = value ? parseDate(value) : null;

  const handleDateChange = (newValue) => {
    if (newValue && newValue.isValid()) {
      const formattedDate = newValue.format("YYYY-MM-DD");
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
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        id={id}
        name={name}
        format="DD/MM/YYYY" // Placeholder dan input tetap dd/mm/yyyy
        value={parsedValue} // Gunakan Dayjs object yang sudah diparse
        sx={{ borderRadius: "8px !important" }}
        onChange={handleDateChange} // Custom handler untuk format string
        slotProps={{
          textField: {
            size: "small",
            fullWidth: true,
            sx: {
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px !important",
                backgroundColor: "#f9fafb",
                "& fieldset": {
                  borderColor: "#d1d5db",
                  borderWidth: 1,
                  borderRadius: "12px !important",
                },
                "&:hover fieldset": {
                  borderColor: "#9ca3af",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#6366f1",
                  borderWidth: 2,
                },
                "& .MuiOutlinedInput-input": {
                  padding: "8px 12px",
                },
              },
              "& .MuiInputLabel-root": {
                color: "#6b7280",
                "&.Mui-focused": {
                  color: "#6366f1",
                },
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderRadius: "8px !important",
              },
              "& .MuiPickersCalendarHeader-switchViewButton, & .MuiPickersDay-root":
                {
                  borderRadius: "8px !important",
                },
            },
          },
        }}
      />
    </LocalizationProvider>
  );
}

export default CalenderPicker2;