import React from "react";
import Container from "../../../../../shared/presentation/components/container/Container";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import useTimSalesView from "../../hooks/useTimSalesView";
import TitleCustom from "../../../../../shared/presentation/components/text/TitleCustom";
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button"; // Impor Button
import { Eye, Trash2 } from "lucide-react"; // Impor ikon
import ToggleButton from "../../../../../shared/presentation/components/button/ToggleButton";

function TimSalesView() {
  const { timSales, loading, handleLeaderChange } = useTimSalesView();

  const columns = [
    { header: "Nama", key: "nama" },
    { header: "User Id", key: "id" },
    { header: "Username", key: "username" },
    {
      header: "Ketua?",
      cellRenderer: (row, { rowIndex }) => (
        <ToggleButton
          initialValue={row.isLeader || 0} 
          onChange={(value) => handleLeaderChange(rowIndex, value)}
        />
      ),
    },
    {
      header: "Actions",
      cellRenderer: (row, { onDelete, rowIndex }) => (
        <div className="flex justify-center">
          <Button
            variant="danger"
            size="md"
            onClick={() => onDelete(rowIndex)}
            className="flex items-center"
            disabled={loading}
          >
            <Trash2 className="mr-1" size={15} />
            Delete
          </Button>
        </div>
      ),
    },
  ];

  // Fungsi dummy untuk delete
  const handleDelete = (rowIndex) => {
    console.log("Delete clicked for row:", rowIndex);
    // Logika delete bisa ditambahkan di sini jika diperlukan
  };

  return (
    <Container className="space-y-6">
      <TitleCustom className="text-center">Tim Sales</TitleCustom>
      <div className="grid grid-cols-2 gap-4 mt-10">
        <div className="inline-flex items-center justify-center gap-2">
          <Label className="text-lg">Nama Tim</Label>
          <InputField
            type="text"
            width="w-90"
            value={timSales.nama || ""}
            readOnly
            loading={loading}
          />
        </div>
        <div className="inline-flex items-center justify-center gap-2">
          <Label>Branch</Label>
          <InputField
            type="text"
            width="w-90"
            value={timSales.branch || ""}
            readOnly
            loading={loading}
          />
        </div>
      </div>
      <TitleCustom className="mt-10 text-center">Anggota Tim Sales</TitleCustom>
      <div className="overflow-x-auto mt-4">
        <Table
          columns={columns}
          data={timSales.anggota || []}
          loading={loading}
          itemsPerPage={5}
          noDataMessage="Tidak ada anggota dalam tim ini."
          onDelete={handleDelete}
        />
      </div>
    </Container>
  );
}

export default TimSalesView;