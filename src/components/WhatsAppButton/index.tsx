import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton: React.FC = () => (
  <a
    href="https://wa.me/5541997221455"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat no WhatsApp"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
  >
    <FaWhatsapp className="w-7 h-7" />
  </a>
);

export default WhatsAppButton;
