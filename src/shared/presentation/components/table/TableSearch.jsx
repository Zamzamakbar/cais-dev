import React, { useState, useEffect, useRef, useMemo } from "react";
import Button from "@/shared/presentation/components/button/Button";
import OptionSearch from "@/shared/presentation/components/option/OptionSearch";
import { Search } from "lucide-react";
import InputField from "../field/Input";


const TableSearch = React.memo(({ // Tetap gunakan memo
  columns = [],
  initialSearchColumn = columns[0]?.key || "",
  loading = false,
  onSearch,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchColumn, setSearchColumn] = useState(initialSearchColumn);
  const [searchValue, setSearchValue] = useState("");
  const searchContainerRef = useRef(null);

  // Konversi columns ke format options untuk OptionSearch
  const columnOptions = useMemo(() => columns.map((col) => ({
    value: col.key,
    label: col.header,
  })), [columns]);

  // Efek untuk mengatur ulang state hanya saat initialSearchColumn berubah
  useEffect(() => {
    setSearchColumn(initialSearchColumn);
    setSearchValue("");
    // Jangan atur isSearchOpen di sini untuk mencegah penutupan otomatis
  }, [initialSearchColumn]);

  // Efek untuk menangani klik di luar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleColumnChange = (e) => {
    const newColumn = e.target.value;
    setSearchColumn(newColumn);
    onSearch?.(newColumn, searchValue);
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setSearchValue(newValue);
    onSearch?.(searchColumn, newValue);
  };

  return (
    <div className="mb-4" ref={searchContainerRef}>
      <div className="flex items-center">
        <Button
          size="md"
          variant="success"
          rounded="lg"
          onClick={handleSearchToggle}
          className="mr-2 flex items-center"
          disabled={loading}
        >
          <Search className="mr-1 h-5 w-5" />
          Search
        </Button>
        {isSearchOpen && (
          <div className="inline-flex gap-3">
            <OptionSearch
              options={columnOptions}
              value={searchColumn}
              placeHolder="Pilih Column"
              onChange={handleColumnChange}
              disabled={loading}
            />
            <InputField
              
              value={searchValue}
              onChange={handleInputChange}
              placeholder="Ketik untuk mencari..."
              width="w-50"
              disabled={loading}
              autoFocus // Fokus otomatis saat panel terbuka
            />
          </div>
        )}
      </div>
    </div>
  );
});



export default TableSearch;