import { useEffect, useState } from "react";
import ToggleTab from "../../ToggleTab";
import FormView1 from "./FormView1";
import FormView2 from "./FormView2";
import FormView3 from "./FormView3";
import useLeadsView from "@/pages/leads/hooks/view/useLeadsView";
import Button from "@/shared/presentation/components/button/Button";
import { fetchLeadsDataById } from "@/pages/leads/store/leadsViewSlice";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

const LeadsInfoView = () => {
    const dispatch = useDispatch();
    const [tab, setTab] = useState(0);
    const [direction, setDirection] = useState(0);
    const { handleSubmit } = useLeadsView();
    const { id } = useParams();

    useEffect(() => {
        dispatch(fetchLeadsDataById(id));

    }, [dispatch, id]);

    const handleTabChange = (newTab) => {
        if (newTab >= 0 && newTab <= 2) { // Batasi rentang tab (0, 1, 2)
            const newDirection = newTab > tab ? 1 : newTab < tab ? -1 : 0;
            setDirection(newDirection);
            setTab(newTab);
        }
    };

    return (
        <>
            <div className="flex justify-center mt-2">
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
                    {tab === 0 && <FormView1 />}
                    {tab === 1 && <FormView2 />}
                    {tab === 2 && <FormView3 />}
                </div>
            </div>

            <div className="flex justify-between p-4">
                {tab > 0 ? (
                    <button
                        onClick={() => handleTabChange(tab - 1)}
                        className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                    >
                        Sebelumnya
                    </button>
                ) : (
                    <div></div>
                )}

                {tab < 2 ? (
                    <Button
                        onClick={() => handleTabChange(tab + 1)}
                        disabled={tab === 2}
                        variant="success"

                    >
                        Selanjutnya
                    </Button>
                ) : (
                    <Button
                        onClick={handleSubmit} // Bisa disesuaikan dengan logika update
                        variant="aqua"
                    >
                        Update
                    </Button>
                )}
            </div>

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
        </>
    );
};

export default LeadsInfoView;