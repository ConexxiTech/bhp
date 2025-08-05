import React from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/NavBar";

type Member = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

const TEAM: Member[] = [
  {
    name: "Rodrigo Barbosa Machado",
    role: "CEO e Fundador",
    image: "/image/rodrigo.png",
    bio: `Rodrigo Barbosa Machado é graduado em Economia pela Universidade Federal do Paraná (UFPR), com Especialização em Gestão Empresarial pela mesma instituição e MBA em Gestão Estratégica pela Fundação Getúlio Vargas (FGV). Com uma carreira sólida no setor financeiro, Rodrigo ocupou cargos de liderança em instituições nacionais e multinacionais, incluindo Gerente de Grandes Empresas e Gerente Regional, liderando equipes com foco em resultados e satisfação do cliente.

Fundou há mais de 10 anos uma bem‑sucedida empresa de varejo e atuou como mentor de startups, além de participar de uma imersão no Vale do Silício para aprimorar suas habilidades em inovação e tecnologia. Ele possui as certificações CFP® e CEA, sendo professor do MBA de Investimentos da PUC‑PR.`,
  },
  {
    name: "Cibelle Taques",
    role: "HEAD de Onboarding e Relacionamento com Clientes",
    image: "/image/cibelle.png",
    bio: `Cibelle Taques é especialista em Gestão Empresarial, com formação em Administração e pós‑graduação em Marketing, Psicologia Organizacional e Gestão de Pessoas pela PUC‑PR. Com mais de 20 anos de experiência em cargos de liderança, construiu uma carreira sólida atuando em áreas estratégicas como Marketing, CRM, Planejamento de Vendas e Contact Center, impulsionando resultados e a performance de grandes negócios.`,
  },
];

const Team: React.FC = () => (
  <div className="w-full h-screen">
    <Navbar variant="solid" />
    <section className="bg-white py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-12">Nosso Time</h2>

        <div className="space-y-16">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="flex flex-col md:flex-row items-start gap-8"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover border-2 border-yellow-500"
              />

              <div className="flex-1">
                <h3 className="text-[#111111] text text-2xl font-semibold">
                  {member.name}
                </h3>
                <p className="text-yellow-600 mb-4">{member.role}</p>
                <p className="text-[#333333] leading-relaxed whitespace-pre-line">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Team;
