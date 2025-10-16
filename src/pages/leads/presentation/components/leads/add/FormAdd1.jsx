import { useAddLeads } from "@/pages/leads/hooks/add/useAddLeads";
import { useRegionData } from "@/pages/leads/hooks/add/useRegionData";
import Container from "@/shared/presentation/components/container/Container";
import InputField from "@/shared/presentation/components/field/Input";
import OptionSearch from "@/shared/presentation/components/option/OptionSearch";
import Label from "@/shared/presentation/components/text/Label";
import { PmaPmdnOptions } from "../../../constants/PmaPmdnOptions";
import Options from "@/shared/presentation/components/option/Option";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCompanyOptions, fetchJenisPerusahaanOptions, fetchKategoriPerusahaanOptions } from "@/pages/leads/store/addLeadsSlice";


const FormAdd1 = ({ }) => {
    const dispatch = useDispatch();
    const { provinsiOptions, kotaOptions, kecamatanOptions, kelurahanOptions, wilayahOptions,benuaOptions,negaraOptions } = useRegionData();
    const { handleInputChange } = useAddLeads();
    const { formData, jenisPerusahaanOptions, companyOptions, kategoriPerusahaanOptions } = useSelector((state) => state.addleads);
    useEffect (() => {
        dispatch(fetchJenisPerusahaanOptions()),
        dispatch(fetchCompanyOptions());
        dispatch(fetchKategoriPerusahaanOptions());
    }, [dispatch]);
        
    

    return (
        <Container className="mb-7">
            <div className="grid grid-cols-2 gap-6">
                {/* Row 1 */}
                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Nama</Label>
                    <InputField
                        type="text"
                        name="nama_perusahaan"
                        value={formData?.nama_perusahaan || ''}
                        onChange={handleInputChange}
                        placeHolder="Masukkan nama"
                        required
                        className="flex-1 rounded-lg"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Company Group</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="perusahaan_group_id"
                            options={companyOptions}
                            value={formData?.perusahaan_group_id || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Company Group"
                            className="rounded-lg " />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Kategori Perusahaan</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="bidang_perusahaan"
                            options={kategoriPerusahaanOptions}
                            value={formData?.bidang_perusahaan || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Kategori Perusahaan"
                            className="rounded-lg " />
                    </div>
                </div>

                {/* Row 2 */}
                <div className="flex items-center gap-2">
                    <Label className="w-30 ">Jenis Perusahaan</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="jenis_perusahaan"
                            options={jenisPerusahaanOptions}
                            value={formData?.jenis_perusahaan || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Jenis Perusahaan"
                            className="rounded-lg " />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Provinsi</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="provinsi"
                            options={provinsiOptions}
                            value={formData?.provinsi || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Provinsi"
                            className="rounded-lg " />
                    </div>
                </div>

                {/* Row 3 */}
                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Kota</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="kota"
                            options={kotaOptions}
                            value={formData?.kota || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Kota"
                            className="rounded-lg " />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Kecamatan</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="kecamatan"
                            options={kecamatanOptions}
                            value={formData?.kecamatan || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Kecamatan"
                            className="rounded-lg " />
                    </div>
                </div>

                {/* Row 4 */}
                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Kelurahan</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="kelurahan"
                            options={kelurahanOptions}
                            value={formData?.kelurahan || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Kelurahan"
                            className="rounded-lg " />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Wilayah</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="branch"
                            options={wilayahOptions}
                            value={formData?.branch || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Wilayah"
                             />
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Alamat Perusahaan</Label>
                    <InputField
                        type="textarea"
                        name="alamat_perusahaan"
                        value={formData?.alamat_perusahaan || ''}
                        onChange={handleInputChange}
                        placeHolder="Masukkan Alamat Perusahaan"
                        
                    />
                </div>

                {/* Row 5 */}
                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">No.Telp</Label>
                    <InputField
                        type="number"
                        name="telp_perusahaan"
                        value={formData?.telp_perusahaan || ''}
                        onChange={handleInputChange}
                        required
                        
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">PMA / PMDN</Label>
                    <div className="flex-1">
                        <Options
                            name="pma"
                            options={PmaPmdnOptions}
                            value={formData?.pma || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Opsi"
                             />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Benua</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="benua"
                            options={benuaOptions}
                            value={formData?.benua || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Benua"
                             />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Label className="w-30 flex-shrink-0">Negara</Label>
                    <div className="flex-1">
                        <OptionSearch
                            name="negara"
                            options={negaraOptions}
                            value={formData?.negara || ''}
                            onChange={handleInputChange}
                            placeHolder="Pilih Negara"
                             />
                    </div>
                </div>
                

                
            </div>
        </Container>
    );
};

export default FormAdd1;