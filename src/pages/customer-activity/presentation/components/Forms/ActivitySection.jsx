import React, { useState, useEffect } from "react";
import ActivityTelepon from "../Section/ActivityTelepon";
import ActivityVisit from "../Section/ActivityVisit";
import ActivityEmail from "../Section/ActivityEmail";
import ActivityKirimBerkas from "../Section/ActivityKirimBerkas";
import ActivityPilihRO from "../Section/ActivityPilihRO";
import ActivityPilihSales from "../Section/ActivityPilihSales";
import ActivityPilihCRM from "../Section/ActivityPilihCRM";
import Label from "../../../../../shared/presentation/components/text/Label";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Options from "../../../../../shared/presentation/components/option/Option";

function ActivitySection({ formData, handleChange, onOpenEmailModal }) {
  const [activityType, setActivityType] = useState("");

  useEffect(() => {
    setActivityType(formData.tipe || "");
  }, [formData.tipe]);

  const handleTipeChange = (e) => {
    const { value } = e.target;
    handleChange({ target: { name: "tipe", value } });
    setActivityType(value);
  };

  const renderActivityForm = () => {
    switch (activityType) {
      case "Telepon":
      case "Online Meeting":
        return (
          <ActivityTelepon formData={formData} handleChange={handleChange} />
        );
      case "Visit":
        return (
          <ActivityVisit formData={formData} handleChange={handleChange} />
        );
      case "Email":
        return (
          <ActivityEmail
            formData={formData}
            handleChange={handleChange}
            onOpenEmailModal={onOpenEmailModal}
          />
        );
      case "Kirim Berkas":
        return (
          <ActivityKirimBerkas
            formData={formData}
            handleChange={handleChange}
          />
        );
      case "Pilih RO":
        return (
          <ActivityPilihRO formData={formData} handleChange={handleChange} />
        );
      case "Pilih Sales":
        return (
          <ActivityPilihSales
            // timSales={timSales}        // array of tim sales from API
            formData={formData} // state from parent
            handleChange={handleChange} // callback
            // roleId={userRoleId}        // pass current user role id
          />
        );
      case "Pilih CRM":
        return (
          <ActivityPilihCRM
            formData={formData}
            handleChange={handleChange}
            // crmList={crmList} // array from API
          />
        );
      default:
        return null;
    }
  };

  // === kontrol untuk menampilkan/hide Keterangan ===
  const showKeterangan = activityType && !["Visit"].includes(activityType);

  return (
    <div className="mb-6">
      <h6 className="text-lg font-medium mb-4">2. Customer Activity</h6>

      {/* Dropdown Pilih Activity */}
      <div className="mt-4">
        <Label className="block text-sm font-medium text-gray-700">
          Pilih Activity <span className="text-red-500">*</span>
        </Label>
        <Options
          id="tipe-select"
          name="tipe"
          value={activityType}
          onChange={handleTipeChange}
          className="mt-1 block w-full rounded-md border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm shadow-sm"
          options={[
            { value: "Telepon", label: "Telepon" },
            { value: "Online Meeting", label: "Online Meeting" },
            { value: "Email", label: "Email" },
            { value: "Kirim Berkas", label: "Kirim Berkas" },
            { value: "Visit", label: "Visit" },
            { value: "Pilih Sales", label: "Pilih Sales" },
            { value: "Pilih RO", label: "Pilih RO" },
            { value: "Pilih CRM", label: "Pilih CRM" },
          ]}
        />{" "}
        {/* ✅ Perbaiki: Tambahkan array data options dan tutup tag */}
      </div>

      {/* Dynamic Activity Form */}
      <div className="mt-4">{renderActivityForm()}</div>

      {/* Keterangan */}
      {showKeterangan && (
        <div className="mt-4">
          <Label htmlFor="notes_tipe" text="Keterangan" />
          <InputField
            type="textarea"
            id="notes_tipe"
            name="notes_tipe"
            value={formData.notes_tipe || ""}
            onChange={handleChange}
            rows="3"
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm shadow-sm"
          />{" "}
          {/* ✅ Perbaiki: Tambahkan slash di akhir tag */}
        </div>
      )}
    </div>
  );
}

export default ActivitySection;
