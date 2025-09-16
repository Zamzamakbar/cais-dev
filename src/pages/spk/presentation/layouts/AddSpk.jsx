import React, { useState } from "react";
import AddSpkForm from "../components/AddSpkForm";
import SiteList from "../components/table/SiteList";
import SubmitButton from "../components/AddSpkButton";

function AddSpk() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      {/* Form SPK */}
      <AddSpkForm onSelectCustomer={setSelectedCustomer} />

      {/* {/* Site List hanya muncul kalau ada customer  */}

      {selectedCustomer && (
        <>
          <SiteList customer={selectedCustomer} />
          <SubmitButton />
        </>
      )}
    </div>
  );
}

export default AddSpk;
