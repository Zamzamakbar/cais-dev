import React, { useState } from "react";
import Container from "@/shared/presentation/components/container/Container";
import Tab from "@/shared/presentation/components/tab/Tab";
import Header from "../components/leads/view/Header";
import LeadsInfoView from "../components/leads/view/leads-info/LeadsInfoView";
import ContainerContent from "@/shared/presentation/components/container/ContainerContent";


function LeadsView() {
  const [activeTab, setActiveTab] = useState("1");

  const tabs = [
    { id: "1", label: "Info Leads", icon: 'file-user' },
    { id: "2", label: "SPK", icon: 'heart' },
    { id: "3", label: "PKS", icon: 'users' },
    { id: "4", label: "Activity", icon: 'image' },
  ];

  return (
    <Container>
      <Header />
      <ContainerContent className="-mt-14 ">
        <Tab activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} className="justify-end" />
        <div className="p-8">
          {activeTab === "1" && <LeadsInfoView />}
          {activeTab === "2" && <div>Content for Followers</div>}
          {activeTab === "3" && <div>Content for Friends</div>}
          
        </div>
      </ContainerContent>
    </Container>
  );
}

export default LeadsView;