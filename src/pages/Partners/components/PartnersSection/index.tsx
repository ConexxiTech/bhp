import PartnerCard from "../PartnerCard";

type Partner = {
  logo: string;
  title: string;
  description: string;
};

const PARTNERS: Partner[] = [
  {
    logo: "/image/flip.jpeg",
    title: "ANTECIPAÇÃO DE RECEBÍVEIS",
    description:
      "Antecipe seus recebíveis de forma ágil, digital e sem burocracia! Com a Flip, transforme suas vendas em capital de giro na conta da sua empresa em poucos cliques. Saiba mais!",
  },
  {
    logo: "/image/c6.jpg",
    title: "C6 Empresas - A conta PJ grátis do C6 Bank",
    description: "Somos um escritório parceiro do C6 Empresa!",
  },
];

const PartnersSection: React.FC = () => (
  <section className="bg-white py-16">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl font-semibold text-center mb-12">Parceiros:</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PARTNERS.map((partner, idx) => (
          <PartnerCard key={idx} {...partner} />
        ))}
      </div>
    </div>
  </section>
);

export default PartnersSection;
