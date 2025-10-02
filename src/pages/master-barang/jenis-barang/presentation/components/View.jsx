import Button from "../../../../../shared/presentation/components/button/Button";
import Table from "../../../../../shared/presentation/components/table/Table";
import TitleCustom from "../../../../../shared/presentation/components/text/TitleCustom";


const JenisBarangView = ({ title,columns,data, onClose, }) => {

  return (
    <>
      <TitleCustom className="text-lg text-center mb-5">List Barang {title}</TitleCustom>
      <Table
      columns={columns}
      data={data}
      className="h-100"
      />
      <div className="flex justify-center space-x-4">
        <Button
          variant="danger"
          rounded="lg"
          size="md"
          onClick={onClose}
         
        >
          Tutup
        </Button>
        
      </div>
    </>
  );
};
export default JenisBarangView;