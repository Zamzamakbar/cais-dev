import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBranchOptions,
  fetchStatusOptions,
  fetchSumberOptions,
} from "../../../../store/leadsSlice";
import { useFilter } from "../../../../hooks/list/useFilter";
import Label from "@/shared/presentation/components/text/Label";
import CalenderPicker2 from "@/shared/presentation/components/field/CalenderPicker2";
import OptionSearch from "@/shared/presentation/components/option/OptionSearch";
import Button from "@/shared/presentation/components/button/Button";


const FilterList = ({ onClose }) => {
  const dispatch = useDispatch();
  const { branchOptions, sumberOptions, statusOptions,loading } = useSelector((state) => state.leads);
  const { formData, handleInputChange, handleSubmit, handleReset } = useFilter();

  useEffect(() => {
    dispatch(fetchBranchOptions());
    dispatch(fetchSumberOptions());
    dispatch(fetchStatusOptions());
  }, [dispatch]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-lg font-semibold mb-4">Filter Leads</div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Tanggal Dari</Label>
          <CalenderPicker2 name="tgl_dari" value={formData.tgl_dari} onChange={handleInputChange} />
        </div>
        <div>
          <Label>Tanggal Sampai</Label>
          <CalenderPicker2 name="tgl_sampai" value={formData.tgl_sampai} onChange={handleInputChange} />
        </div>
        <div className="col-span-2">
          <Label>Wilayah</Label>
          <OptionSearch name="wilayah" value={formData.wilayah} options={branchOptions} onChange={handleInputChange} placeHolder="Pilih Wilayah" />
        </div>
        <div className="col-span-2">
          <Label>Sumber Leads</Label>
          <OptionSearch name="sumber_leads" value={formData.sumber_leads} options={sumberOptions} onChange={handleInputChange} placeHolder="Pilih Sumber"/>
        </div>
        <div className="col-span-2">
          <Label>Status Leads</Label>
          <OptionSearch name="status_leads" value={formData.status_leads} options={statusOptions} onChange={handleInputChange} placeHolder="Pilih Status" />
        </div>
      </div>
      <div className="flex justify-end space-x-4">
        <Button variant="secondary" rounded="lg" size="md" onClick={handleReset} disabled={loading}>
          Reset
        </Button>
        <Button variant="secondary" rounded="lg" size="md" onClick={onClose} disabled={loading}>
          Batal
        </Button>
        <Button variant="aqua" rounded="lg" size="md" type="submit" disabled={loading}>
          Terapkan
        </Button>
      </div>
    </form>
  );
};

export default FilterList;