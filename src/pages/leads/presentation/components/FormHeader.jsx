function FormHeader() {
  const now = new Date().toLocaleDateString();

  return (
    <div className="flex justify-between items-center border-b px-6 py-3 bg-gray-50">
      <span className="font-semibold">Form Leads</span>
      <span className="text-sm text-gray-500">
        {new Date(now).toLocaleDateString("id-ID", {
          weekday: "long", // Senin, Selasa, ...
          year: "numeric",
          month: "long", // Januari, Februari
          day: "numeric",
        })}
      </span>
    </div>
  );
}

export default FormHeader;
