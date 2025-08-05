import React from "react";
import Card from "../../components/Card";
import Footer from "../../components/Footer";
import Navbar from "../../components/NavBar";
import WhatsAppButton from "../../components/WhatsAppButton";

const Presentation: React.FC = () => {
  const CardsInfos = [
    {
      title: "A conta PJ que impulsiona o seu negócio",
      description:
        "Abra sua conta empresarial no C6 Bank sem tarifas, com cartão de crédito sem anuidade, Pix ilimitado e crédito simplificado. Tenha tudo o que precisa para fazer sua empresa crescer em um só aplicativo.",
      imageSrc: "image/conta-pj.png",
    },
    {
      title: (
        <>
          <b>C6</b>Empresas: <br /> Pix Grátis e ilimitado para enviar e receber
          dinheiro
        </>
      ),
      description:
        "A conta PJ que impulsiona seu negócio. Aproveite as Facilidades para a gestão de seu Fluxo de Caixa. Pix grátis, transfira sem tarifa para outros Bancos e  também faça sua Folha de Pagamento sem Custo.",
      imageSrc: "image/pix.png",
    },
    {
      title: "Aproveite 100 boletos mensais sem custo adicional",
      description:
        "Com a conta C6 Empresas, você emite até 100 boletos grátis por mês e economiza ainda mais. Concentre toda a gestão financeira do seu negócio em um único lugar.",
      imageSrc: "image/boletos.png",
    },
    {
      title: "Receba pagamentos em qualquer lugar com C6Pay",
      description: (
        <>
          Ofereça mais praticidade para seus clientes e simplifique a gestão do
          seu negócio. Com a maquininha C6Pay, você conta com taxas
          competitivas, integração ao C6 Empresas e suporte de qualidade para
          vender mais.
          <br />
          <br />
          <b>Link de pagamento</b>: Receba suas vendas online no débito e no
          crédito. É so gerar um link, compartilhar com seu cliente e ponto!
          <br />
          <b>Portal C6 Pay</b>: Um canal para gerenciar as vendas em tempo real.
          <br />
          <br />
          Peça a maquininha e aproveite as menores taxas do mercado.
        </>
      ),
      imageSrc: "image/c6-pay.png",
    },
    {
      title: "C6 Business: o cartão ideal para micro e pequenos empreendedores",
      description:
        "Tenha mais praticidade na gestão do seu negócio, controle financeiro avançado e benefícios exclusivos para crescer com tranquilidade. Solicite agora o C6 Business e dê um passo à frente na sua jornada empreendedora.",
      imageSrc: "image/cartao.png",
    },
    {
      title: "Uma conta internacional com cartão para o seu negócio",
      description:
        "Abra sua Conta Global C6 Empresas e receba um cartão de débito internacional Mastercard para pagar menos tarifas e facilitar as transações no exterior. Simplifique a gestão financeira da sua empresa em qualquer lugar do mundo.",
      imageSrc: "image/conta-internacional.png",
    },
  ];

  return (
    <div className="relative w-full h-screen bg-black">
      <WhatsAppButton />
      <img
        src="image/BHP.png"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      <Navbar variant="overlay" />

      <div className="mx-auto my-auto container relative z-10 flex flex-col justify-center items-start h-full px-6">
        <h1 className="text-white text-4xl md:text-6xl font-light">
          <img src="/image/logo-headers.png" className="w-96" />
        </h1>
        <p className="text-white text-lg md:text-xl mt-4 max-w-2xl">
          A BHP oferece soluções financeiras inteligentes e inovadoras para
          impulsionar o seu negócio. Somos um Escritório Parceiro C6 Empresas e
          proporcionamos tecnologia de ponta e atendimento personalizado para
          otimizar a gestão financeira, crédito e serviços bancários da sua
          empresa. Transformamos desafios em conquistas financeiras.
        </p>
        <button
          className="mt-6 px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-semibold rounded-lg"
          onClick={() => window.open("https://wa.me/5541997221455")}
        >
          ABRA SUA CONTA
        </button>
      </div>

      {CardsInfos.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          description={card.description}
          imageSrc={card.imageSrc}
          reverse={index % 2 === 1} // Alterna a ordem dos cards
        />
      ))}

      <Footer />
    </div>
  );
};

export default Presentation;
