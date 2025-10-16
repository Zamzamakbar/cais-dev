import { useAddLeads } from "@/pages/leads/hooks/add/useAddLeads";
import useLeadsView from "@/pages/leads/hooks/view/useLeadsView";
import { fetchKebutuhanOptions, fetchSumberOptions } from "@/pages/leads/store/leadsViewSlice";
import Container from "@/shared/presentation/components/container/Container";
import MultiOptions from "@/shared/presentation/components/option/MultiOptions";

import OptionSearch from "@/shared/presentation/components/option/OptionSearch";
import Label from "@/shared/presentation/components/text/Label";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const FormView2 = ({ }) => {
  const dispatch = useDispatch();
  const { sumberOptions,kebutuhanOptions, formData} = useSelector((state) => state.leadsview);
  const { handleInputChange, } = useLeadsView();
  console.log("FormView2 formData:", formData);

  useEffect(() => {
    dispatch(fetchSumberOptions());
    dispatch(fetchKebutuhanOptions());
  }, [dispatch]);

  return <Container className="mb-7">
    <div className="grid grid-cols-2 gap-4 flex items-center">
      <div className="inline-flex items-center gap-4">
        <Label>Sumber Leads</Label>
        <div className="flex-1">
          <OptionSearch
            name="platform"
            options={sumberOptions}
            value={formData?.platform || ''}
            onChange={handleInputChange}
            placeHolder="Pilih Sumber"
          />
        </div>
      </div>
      <div className="inline-flex items-center gap-4">
        <Label>Kebutuhan</Label>
        <div className="flex-1">
          <MultiOptions
            name="kebutuhan"
            value={formData?.kebutuhan ||[]}
            options={kebutuhanOptions}
            onChange={handleInputChange}
            placeHolder="Pilih Kebutuhan"
          />
        </div>
      </div>
    </div>

  </Container>

};
export default FormView2;