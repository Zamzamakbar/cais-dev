import { Building2 } from "lucide-react";
import { useSelector } from "react-redux";


const Header= () => {
    const { formData} = useSelector((state) => state.leadsview);
   
  return (
    <div className="max-w-8xl mx-auto">
      <div className="relative flex items-center bg-primary rounded-lg overflow-hidden shadow-lg h-80">
            <Building2 size={100} className="text-white mx-10" />
        <div className="text-white">
          <h2 className="text-3xl font-bold mb-1">{formData?.title_perusahaan || ''}</h2>
          <p className="text-gray-300 text-lg">{formData?.nama_kota || ''}</p>
          <p className="text-gray-300 text-lg font-medium">{formData?.nama_bidang_perusahaan || ''}</p>
        </div>
      </div>
    </div>
  );
};

export default Header;