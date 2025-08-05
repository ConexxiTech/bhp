import React from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/NavBar";
import WhatsAppButton from "../../components/WhatsAppButton";

const Mission: React.FC = () => (
  <div className="w-full h-screen">
    <WhatsAppButton />
    <Navbar variant="solid" />
    <section className="bg-white py-16">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Missão & Visão */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <img src="/icons/target.png" alt="Missão" />
            <h2 className="text-[#111111] text-3xl font-bold mb-4">Missão:</h2>
            <p className="text-lg text-[#333333] leading-relaxed max-w-md">
              Proporcionar soluções financeiras completas e personalizadas para
              empresas e pessoas, sendo um parceiro confiável, conectando
              serviços e tecnologias de ponta, pautados por ética e proximidade.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <img src="/icons/eye.png" alt="Visão" />
            <h2 className="text-[#111111] text-3xl font-bold mb-4">Visão:</h2>
            <p className="text-lg text-[#333333] leading-relaxed max-w-md">
              Proporcionar soluções financeiras completas e personalizadas para
              empresas e pessoas, sendo um parceiro confiável, conectando
              serviços e tecnologias de ponta, pautados por ética e proximidade.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div className="flex justify-center mt-16">
          <img src="/icons/diamond.png" alt="" />
        </div>
        <h2 className="text-[#111111] text-3xl font-semibold text-center mt-6 mb-8">
          Valores:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-yellow-500 mb-2">Inovação</h3>
            <p className="text-[#333333] leading-relaxed">
              Proporcionamos soluções financeiras criativas e modernas para
              atender às necessidades exclusivas dos nossos clientes.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-yellow-500 mb-2">
              Excelência
            </h3>
            <p className="text-[#333333] leading-relaxed">
              Compromisso com a qualidade em cada serviço oferecido.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-yellow-500 mb-2">
              Transparência e Ética
            </h3>
            <p className="text-[#333333] leading-relaxed">
              Relacionamentos baseados em confiança, clareza e integridade em
              todas as nossas ações.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-yellow-500 mb-2">Parceria</h3>
            <p className="text-[#333333] leading-relaxed">
              Trabalhamos lado a lado com nossos clientes, para alcançar seus
              objetivos.
            </p>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-yellow-500 mb-2">
              Atendimento Segmentado
            </h3>
            <p className="text-[#333333] leading-relaxed">
              Para pequenas empresas, oferecemos soluções práticas e adaptadas
              às suas necessidades, com suporte ágil e eficiente. Para médias e
              grandes empresas, desenvolvemos consultorias personalizadas e
              ajustadas às demandas específicas de cada cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Mission;
