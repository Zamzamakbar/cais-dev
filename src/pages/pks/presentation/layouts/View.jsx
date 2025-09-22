import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInfoCircle,
  faCalendarCheck,
  faMoneyBill,
  faDollarSign,
  faChartLine,
  faExclamationCircle,
  faFileAlt,
} from "@fortawesome/free-solid-svg-icons";
import Content from "../components/view/Content";
import Header from "../components/view/Header";
import TabPanel from "../../../../shared/presentation/components/panel/Tab";
import Container from "../../../../shared/presentation/components/container/Container";

const PksView = () => {
  const [activeTab, setActiveTab] = useState("informasi-dasar");

  const tabs = [
    { key: "informasi-dasar", label: "Informasi Dasar", icon: <FontAwesomeIcon icon={faInfoCircle} /> },
    { key: "aktifitas", label: "Aktifitas", icon: <FontAwesomeIcon icon={faCalendarCheck} /> },
    { key: "hpp", label: "HPP", icon: <FontAwesomeIcon icon={faMoneyBill} /> },
    { key: "harga-jual", label: "Harga Jual", icon: <FontAwesomeIcon icon={faDollarSign} /> },
    { key: "gpm", label: "GPM", icon: <FontAwesomeIcon icon={faChartLine} /> },
    { key: "issue", label: "Issue", icon: <FontAwesomeIcon icon={faExclamationCircle} /> },
    { key: "perjanjian", label: "Perjanjian", icon: <FontAwesomeIcon icon={faFileAlt} /> },
  ];

  return (
    <Container className="space-y-6">
      {/* HEADER */}
      <Header />

      {/* NAV TABS */}
      <TabPanel tabs={tabs} setActiveTab={setActiveTab} activeTab={activeTab} />

      {/* CONTENT */}
      <Content activeTab={activeTab} />
    </Container>
  );
};

export default PksView;