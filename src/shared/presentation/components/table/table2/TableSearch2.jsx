import React from "react";
import Button from "@/shared/presentation/components/button/Button";
import OptionSearch from "@/shared/presentation/components/option/OptionSearch";
import { Search } from "lucide-react";
import Label from "../../text/Label";
import InputField from "../../field/Input";

const TableSearch2 = ({
  label,
  isSearchOpen,
  setIsSearchOpen,
  columnOptions,
  searchColumn,
  setSearchColumn,
  searchValue,
  setSearchValue,
  loading,
}) => {
  return (
    <div className="flex justify-between mb-4 items-end">
      <Label>{label}</Label>
      <div className="flex items-center">
        <Button
          size="md"
          variant="success"
          rounded="lg"
          onClick={() => setIsSearchOpen(!isSearchOpen)}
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
              onChange={(e) => setSearchColumn(e.target.value)}
            />
            <InputField
              
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Ketik untuk mencari..."
              width="w-70"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TableSearch2;