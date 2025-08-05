import React from "react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#161616] text-gray-300">
      {/* Conteúdo principal */}
      <div className="container mx-auto px-6 py-12">
        {/* Logo + Disclaimer */}
        <div className="flex flex-col items-center text-center space-y-4">
          {/* Substitua por seu SVG/Componente de Logo */}
          <h2 className="text-4xl font-bold text-white">BHP</h2>
          <p className="text-sm max-w-2xl">
            O presente site foi criado por um parceiro e distribuidor de
            produtos do C6 Bank e as informações aqui citadas são de total
            responsabilidade de seus criadores. Nenhuma informação é oficial do
            C6 Bank. Para mais informações acesse o{" "}
            <a
              href="https://www.c6bank.com.br"
              target="_blank"
              rel="noopener"
              className="underline hover:text-yellow-500"
            >
              site do C6 Bank
            </a>{" "}
            ou contate os nossos canais oficiais:
          </p>
        </div>

        {/* Grid de contatos */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-yellow-500 uppercase">
                Central de Relacionamento 24h (app C6)
              </h3>
              <p>No app C6 Bank</p>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-500 uppercase">
                Ouvidoria
              </h3>
              <p>
                9h às 18h • Seg–Sex (exceto feriados)
                <br />
                0800 660 6060
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-500 uppercase">
                SAC 24h
              </h3>
              <p>0800 660 0060</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-yellow-500 uppercase">
                Capitais e Regiões Metropolitanas
              </h3>
              <p>3003‑6116</p>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-500 uppercase">
                Demais localidades
              </h3>
              <p>0800 660 6116</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-yellow-500 uppercase">Email</h3>
              <p>faleconosco@c6bank.com.br</p>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-500 uppercase">
                WhatsApp
              </h3>
              <p>(11) 2832 6088</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12 flex justify-center space-x-6">
        <a
          href="https://www.instagram.com/bhp.solucoes_empresariais/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-yellow-500 transition-colors"
          aria-label="Instagram"
        >
          <FaInstagram size={24} />
        </a>
        <a
          href="https://www.linkedin.com/company/bhpconexaoc6"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-yellow-500 transition-colors"
          aria-label="LinkedIn"
        >
          <FaLinkedin size={24} />
        </a>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-4 text-center text-xs space-y-1">
        <p>
          © 2025 BHP – Beyond Hub Partners | Todos os direitos reservados |
          CNPJ: 57.766.257/0001‑76
        </p>
        <p>
          Desenvolvido por{" "}
          <a
            href="https://conexxi.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-500 hover:underline"
          >
            Conexxi
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
