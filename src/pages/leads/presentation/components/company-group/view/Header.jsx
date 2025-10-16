import { Building2 } from "lucide-react";
import { useSelector } from "react-redux";


const Header= () => {
    const { formData} = useSelector((state) => state.companyGroupView);
    
   
  return (
    <div className="max-w-8xl mx-auto">
      <div className="relative flex items-center bg-primary rounded-lg overflow-hidden shadow-lg h-80">
            <Building2 size={100} className="text-white mx-10" />
        <div className="text-white">
          <h2 className="text-3xl font-bold mb-1">{formData?.title_grup || ''}</h2>
          <p className="text-gray-300 text-lg">Jumlah Perusahaan: {formData?.jumlah_perusahaan || '0'}</p>
        </div>
      </div>
    </div>
  );
};

export default Header;