import React from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/NavBar";
import WhatsAppButton from "../../components/WhatsAppButton";
import PartnersSection from "./components/PartnersSection";

const Partners: React.FC = () => {
  return (
    <div className="w-full h-screen">
      <WhatsAppButton />
      <Navbar variant="solid" />
      <PartnersSection />
      <Footer />
    </div>
  );
};

export default Partners;
