import { useState } from "react";

export default function useLeads(initialData = []) {
  const [leads, setLeads] = useState(initialData);

  const addLead = (newLead) => {
    setLeads((prev) => [...prev, newLead]);
  };

  const deleteLead = (index) => {
    setLeads((prev) => prev.filter((_, i) => i !== index));
  };

  const updateLead = (index, updatedLead) => {
    setLeads((prev) =>
      prev.map((lead, i) => (i === index ? updatedLead : lead))
    );
  };

  return { leads, addLead, deleteLead, updateLead };
}
