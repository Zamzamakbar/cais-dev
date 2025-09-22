import { useState } from "react";

export default function useGroups(initialData = []) {
  const [groups, setGroups] = useState(initialData);

  const addGroup = (newGroup) => {
    setGroups((prev) => [...prev, newGroup]);
  };

  const deleteGroup = (index) => {
    setGroups((prev) => prev.filter((_, i) => i !== index));
  };

  const updateGroup = (index, updatedGroup) => {
    setGroups((prev) =>
      prev.map((group, i) => (i === index ? updatedGroup : group))
    );
  };

  return { groups, addGroup, deleteGroup, updateGroup };
}
