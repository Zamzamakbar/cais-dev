import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SidebarStep from "../components/step/Sidebar";
import QuotationStep1 from "../components/step/Step1";
import QuotationStep2 from "../components/step/Step2";
import QuotationStep3 from "../components/step/Step3";
import QuotationStep4 from "../components/step/Step4";
import QuotationStep5 from "../components/step/Step5";
import QuotationStep6 from "../components/step/Step6";
import QuotationStep7 from "../components/step/Step7";
import QuotationStep8 from "../components/step/Step8";
import QuotationStep9 from "../components/step/Step9";
import QuotationStep10 from "../components/step/Step10";
import QuotationStep11 from "../components/step/Step11";
import QuotationStep12 from "../components/step/Step12";
import { useNavigate } from "react-router-dom";
import Container from "../../../../shared/presentation/components/container/Container";

function QuotationStep() {
  const navigate = useNavigate();
  const [selectedJenis, setSelectedJenis] = useState("reguler");
  const [currentStep, setCurrentStep] = useState(1);

  // Definisikan nama step
  const stepTitles = {
    1: "Site & Jenis Kontrak",
    2: "Detail Kontrak",
    3: "HeadCount",
    4: "Upah & Management Fee",
    5: "BPJS",
    6: "Aplikasi Pendukung",
    7: "Kaporlap / Seragam",
    8: "Devices",
    9: "Chemical",
    10: "OHC",
    11: "Harga Jual",
    12: "Syarat & Ketentuan",
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 12));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4 },
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      transition: { duration: 0.4 },
    }),
  };

  return (
    
      <Container className="flex flex-col md:flex-row overflow-x-auto">
        {/* Sidebar sinkron dengan step */}
        <SidebarStep currentStep={currentStep} />

        <div className="flex-1 p-8 flex flex-col">
          {/* Header */}
          <div className="text-center mb-8">
            <p className="text-gray-600 font-semibold text-sm md:text-base dark:text-white uppercase">
              {`${stepTitles[currentStep]}`}
            </p>
            <p className="text-gray-600 text-sm md:text-base mt-2 dark:text-white">
              Leads/Customer : PT Surabaya Mokko Indonesia
            </p>
            <p className="text-gray-600 text-sm md:text-base dark:text-white mt-2">pt tes</p>
          </div>

          {/* Step content dengan animasi */}
          <AnimatePresence mode="wait" custom={currentStep}>
            {currentStep === 1 && (
              <motion.div
                key="step1"
                custom={1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep1
                  selectedJenis={selectedJenis}
                  setSelectedJenis={setSelectedJenis}
                />
              </motion.div>
            )}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep2 />
              </motion.div>
            )}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep3 />
              </motion.div>
            )}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep4 />
              </motion.div>
            )}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep5 />
              </motion.div>
            )}
            {currentStep === 6 && (
              <motion.div
                key="step6"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep6 />
              </motion.div>
            )}
            {currentStep === 7 && (
              <motion.div
                key="step7"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep7 />
              </motion.div>
            )}
            {currentStep === 8 && (
              <motion.div
                key="step8"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep8 />
              </motion.div>
            )}
            {currentStep === 9 && (
              <motion.div
                key="step9"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep9 />
              </motion.div>
            )}
            {currentStep === 10 && (
              <motion.div
                key="step10"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep10 />
              </motion.div>
            )}
            {currentStep === 11 && (
              <motion.div
                key="step11"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep11 />
              </motion.div>
            )}
            {currentStep === 12 && (
              <motion.div
                key="step12"
                custom={-1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <QuotationStep12 />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tombol navigasi */}
          <div className="flex justify-between mt-8">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="bg-gray-400 text-white font-semibold px-12 py-2 rounded-xl hover:bg-gray-500"
              >
                <i className="fas fa-arrow-left mr-1"></i>BACK
              </button>
            )}
            {currentStep < 12 && (
              <button
                type="button"
                onClick={nextStep}
                className="bg-indigo-500 dark:bg-indigo-400 text-white font-semibold px-12 py-2 rounded-xl hover:bg-indigo-700 flex items-center gap-2 ml-auto"
              >
                NEXT<i className="fas fa-arrow-right ml-1"></i>
              </button>
            )}
            {currentStep === 12 && (
              <button
                type="button"
                onClick={() => navigate("/quotation")}
                className="bg-indigo-600 text-white font-semibold px-12 py-2 rounded-xl hover:bg-indigo-700 flex items-center gap-2 ml-auto"
              >
                Selesai<i className="fas fa-arrow-right ml-1"></i>
              </button>
            )}
          </div>
        </div>
      </Container>
    
  );
}

export default QuotationStep;