import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../../../../shared/presentation/components/container/Container";
import TitleCustom from "../../../../shared/presentation/components/text/TitleCustom";
import ToggleTab from "../components/leads/ToggleTab";
import FormAdd1 from "../components/leads/add/FormAdd1";
import FormAdd2 from "../components/leads/add/FormAdd2";
import FormAdd3 from "../components/leads/add/FormAdd3";
import Button from "@/shared/presentation/components/button/Button"; // Impor komponen Button Anda
import { formatDate } from "@/core/utilities/format";
import { useAddLeads } from "../../hooks/add/useAddLeads";
import ContainerContent from "@/shared/presentation/components/container/ContainerContent";

function AddLeads() {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState("");
  const [tab, setTab] = useState(0);
  const [direction, setDirection] = useState(0);
  const{handleSubmit} = useAddLeads();

  useEffect(() => {
    setCurrentDate(formatDate(new Date()));
  }, []);

  const handleTabChange = (newTab) => {
    if (newTab >= 0 && newTab <= 2) {
      const newDirection = newTab > tab ? 1 : newTab < tab ? -1 : 0;
      setDirection(newDirection);
      setTab(newTab);
    }
  };

  

  return (
    <div>
      <ContainerContent >
        <TitleCustom className="text-center pt-6">Form Leads</TitleCustom>
        <div className="flex justify-between p-4 font-medium text-lg">
          <span>Leads baru</span>
          <span>{currentDate}</span>
        </div>
        <div className="flex justify-center mt-9">
          <ToggleTab activeTab={tab} onToggle={handleTabChange} />
        </div>

        <div className="relative px-4 pb-3">
          <div
            key={tab}
            className={`
              transition-all duration-300 ease-out mt-5
              ${direction === 1 ? "animate-[slide-in-right_0.3s_ease-out]" : ""}
              ${direction === -1 ? "animate-[slide-in-left_0.3s_ease-out]" : ""}
            `}
            style={{
              animation: direction === 1
                ? "slide-in-right 0.3s ease-out"
                : direction === -1
                ? "slide-in-left 0.3s ease-out"
                : "none",
            }}
          >
            {tab === 0 && <FormAdd1 />}
            {tab === 1 && <FormAdd2 />}
            {tab === 2 && <FormAdd3 />}
          </div>
        </div>

        <div className="flex justify-between p-4">
          {tab === 0 ? (
            <Button
              variant="secondary" // Sesuaikan variant sesuai kebutuhan (misalnya, gray-200)
              size="md"
              rounded="lg"
              onClick={() => navigate(-1)}
              className="font-medium transition-colors hover:bg-gray-300"
            >
              Kembali
            </Button>
          ) : (
            <Button
              variant="secondary" // Sesuaikan variant
              size="md"
              rounded="lg"
              onClick={() => handleTabChange(tab - 1)}
              disabled={tab === 0}
              className="font-medium transition-colors hover:bg-gray-300"
            >
              Sebelumnya
            </Button>
          )}
          {tab === 2 ? (
            <Button
              variant="aqua" 
              size="md"
              rounded="lg"
              onClick={handleSubmit}
              className="font-medium transition-colors hover:bg-green-600"
            >
              Simpan
            </Button>
          ) : (
            <Button
              variant="success" // Sesuaikan variant
              size="md"
              rounded="lg"
              onClick={() => handleTabChange(tab + 1)}
              disabled={tab === 2}
              className="font-medium transition-colors hover:bg-green-600"
            >
              Selanjutnya
            </Button>
          )}
        </div>
      </ContainerContent>

      <style>{`
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-100%); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

export default AddLeads;