import React from "react";
import Card from "../../components/Card";
import Footer from "../../components/Footer";
import Navbar from "../../components/NavBar";
import WhatsAppButton from "../../components/WhatsAppButton";

const Solutions: React.FC = () => {
  const ITEMS = [
    {
      title: "Crédito e Financiamento",
      description: (
        <>
          Impulsione seu negócio com nossas soluções personalizadas de crédito e
          financiamento. <br /> <br />
          Oferecemos:
          <ul className="list-disc list-inside space-y-2 text-lg">
            <li>Linhas de crédito para capital de giro</li>
            <li>Expansão</li>
            <li>Antecipação de recebíveis</li>
            <li>Leasing de equipamentos.</li>
          </ul>
        </>
      ),
      imageSrc: "/image/credito.png",
    },
    {
      title: "Consultoria Financeira e Estratégica:",
      description: (
        <>
          Conte com nossa consultoria financeira especializada para decisões
          mais estratégicas e inteligentes. Oferecemos soluções completas,
          incluindo:
          <br />
          <br />
          <ul className="list-disc list-inside space-y-2 text-lg">
            <li>
              Análise de fluxo de caixa e demonstração de resultados (DRE).
            </li>
            <li>
              Alocação eficiente de recursos para melhorar o desempenho
              financeiro da sua empresa.
            </li>
            <li>
              Estratégias de investimento personalizadas para potencializar seus
              resultados.
            </li>
          </ul>
          <br />
          Auxiliamos na renegociação e estruturação de dívidas, garantindo
          condições mais vantajosas e sustentáveis.
        </>
      ),
      imageSrc: "/image/consultoria.png",
    },
    {
      title: "Soluções de Pagamentos e Tesouraria:",
      description: (
        <>
          <b>
            Simplifique suas operações financeiras com nossas soluções de
            pagamentos e tesouraria
          </b>
          . Da gestão da folha de pagamento à automatização de recebimentos e
          pagamentos (boletos, PIX, transferências), oferecemos eficiência e
          controle. Nosso serviço de Cash Management garante a otimização do seu
          caixa, maximizando a liquidez e o retorno dos seus recursos.
        </>
      ),
      imageSrc: "/image/solucoes.png",
    },
    {
      title: "Câmbio e Comércio Exterior:",
      description: (
        <>
          <b>Navegue pelo mercado internacional com segurança</b> e taxas
          competitivas. Oferecemos soluções completas para transações
          internacionais, incluindo câmbio para importação e exportação, além de
          remessas internacionais em diferentes moedas. Simplificamos suas
          operações no exterior, para que você possa focar no crescimento global
          do seu negócio.
        </>
      ),
      imageSrc: "/image/cambio.png",
    },
    {
      title: "Gestão de Investimentos e Patrimônio:",
      description: (
        <>
          Te ajudamos a rentabilizar seus recursos, ajustando o retorno ao seu
          perfil de risco. Nossa equipe especializada (com certificação CFP®️)
          realiza um advisory completo, analisando: <br /> <br />{" "}
          <b>Volatilidade</b>: minimização de riscos através de estratégias
          consistentes. <br />
          <b>Índice de Sharpe</b>: maximização do retorno por unidade de risco.{" "}
          <br />
          <b>Gestão de Carteiras</b>: alocação eficiente para atingir seus
          objetivos financeiros.
          <br /> <br />
          Fale com a gente para otimizar sua carteira!
        </>
      ),
      imageSrc: "/image/gestao.png",
    },
    {
      title: "Negociação de Folha de Pagamento:",
      description: (
        <>
          Maximizamos o valor para sua empresa e colaboradores, negociando as
          melhores condições para sua folha de pagamento, garantindo benefícios
          que atendam tanto às necessidades do negócio quanto aos interesses dos
          colaboradores. Nosso processo inclui: <br /> <br />
          <ul className="list-disc list-inside space-y-2 text-lg">
            <li>
              Estruturação da FRP (Request for Proposal) para avaliar
              oportunidades e definir critérios claros.
            </li>
            <li>
              Identificação de novos players e alternativas competitivas no
              mercado.
            </li>
            <li>
              Condução de rodadas de negociação com expertise comprovada,
              incluindo a etapa de Last Call para garantir as melhores
              condições.
            </li>
            <li>
              Com um excelente histórico de sucesso, nossa abordagem estratégica
              gera resultados consistentes e alinhados ao crescimento
              sustentável do seu negócio.
            </li>
          </ul>
        </>
      ),
      imageSrc: "/image/pagamento.png",
    },
    {
      title: "Seguros, Consórcios e Planos de Saúde:",
      description: (
        <>
          Soluções financeiras completas para proteger sua empresa e seus
          colaboradores. Oferecemos consultoria especializada para ajudar sua
          empresa a estruturar:
          <br /> <br />
          <ul className="list-disc list-inside space-y-2 text-lg">
            <li>
              <b>Seguros Corporativos</b>: Proteja seu patrimônio e reduza
              riscos operacionais com apólices adaptadas às suas necessidades.
            </li>
            <li>
              <b>Consórcios</b>: Planeje investimentos de forma estratégica e
              acessível para aquisição de bens e serviços.
            </li>
            <li>
              <b>Planos de Saúde</b>: Negocie os melhores benefícios de saúde
              para seus colaboradores, garantindo qualidade de vida e retenção
              de talentos.
            </li>
          </ul>
          <br /> <br />
          <b>Seguros, Consórcios e Planos de Saúde:</b>
          <ul className="list-disc list-inside space-y-2 text-lg">
            <li>Avaliação detalhada das necessidades do negócio.</li>
            <li>Identificação de fornecedores confiáveis e competitivos.</li>
            <li>
              Negociações estratégicas para garantir as melhores condições de
              mercado.
            </li>
            <li>
              Conte com nossa expertise para proteger o futuro do seu negócio e
              cuidar da sua equipe;
            </li>
          </ul>
        </>
      ),
      imageSrc: "/image/saude.png",
    },
  ];

  return (
    <div className="w-full h-screen">
      <WhatsAppButton />
      <Navbar variant="solid" />
      {ITEMS.map((item, index) => (
        <Card
          description={item.description}
          title={item.title}
          imageSrc={item.imageSrc}
          reverse={index % 2 === 0}
        />
      ))}
      <Footer />
    </div>
  );
};

export default Solutions;
