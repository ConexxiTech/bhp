import React, { useState } from "react";
import { FaBars, FaChevronDown, FaChevronUp, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import LogoC6 from "../LogoC6";

type NavbarProps = { variant?: "overlay" | "solid" };

const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Parceiros", href: "/parceiros" },
  { label: "Nossas soluções", href: "/nossas-solucoes" },
];

const INSTITUTIONAL = [
  { label: "Time", href: "/institucional/time" },
  {
    label: "Missão, Visão e Valores",
    href: "/institucional/missao-visao-valores",
  },
];

const Navbar: React.FC<NavbarProps> = ({ variant = "solid" }) => {
  const [open, setOpen] = useState(false);
  const [instOpen, setInstOpen] = useState(false);
  const isSolid = variant === "solid";

  return (
    <nav
      className={`${
        isSolid ? "bg-[#161616] py-4" : "absolute top-0 left-0 w-full py-6"
      } z-20`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <Link to="/" className="flex gap-8 items-center">
          <img src="/image/logo-header.png" className="w-12" alt="BHP logo" />
          <div className="w-48">
            <LogoC6 />
          </div>
        </Link>

        {/* Desktop Nav (@media(min-width:1289px)) */}
        <div className="hidden [@media(min-width:766px)]:flex items-center space-x-4 text-base font-medium">
          {NAV_LINKS.map((link) => (
            <React.Fragment key={link.href}>
              <Link
                to={link.href}
                className={`hover:text-yellow-500 ${
                  isSolid ? "text-white" : "text-white"
                }`}
              >
                {link.label}
              </Link>
              <span className="text-gray-500">|</span>
            </React.Fragment>
          ))}

          <div className="relative group">
            <button
              className={`flex items-center hover:text-yellow-500 ${
                isSolid ? "text-white" : "text-white"
              }`}
            >
              Institucional <FaChevronDown className="ml-1" />
            </button>
            <div
              className={`absolute right-0 mt-2 w-56 rounded-lg shadow-lg transition-all overflow-hidden ${
                isSolid ? "bg-[#161616]" : "bg-[#161616]"
              } opacity-0 invisible group-hover:visible group-hover:opacity-100`}
            >
              {INSTITUTIONAL.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="block px-4 py-2 text-white hover:bg-yellow-500"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="https://wa.me/5541997221455"
                target="_blank"
                onClick={() => setOpen(false)}
                className="text-white hover:text-yellow-500 mt-auto"
              >
                Contato
              </Link>
            </div>
          </div>
        </div>

        {/* CTA button (@media(min-width:1289px)) */}
        <Link to="https://wa.me/5541997221455" target="_blank">
          <button
            className={`hidden [@media(min-width:766px)]:block px-4 py-2 rounded-lg font-semibold border border-yellow-500 ${
              isSolid
                ? "text-yellow-500 hover:bg-yellow-500 hover:text-black"
                : "text-white hover:bg-yellow-500 hover:text-black"
            }`}
          >
            Abra sua conta
          </button>
        </Link>

        {/* Mobile Hamburger (visible <1289px) */}
        <button
          onClick={() => setOpen(true)}
          className="text-white [@media(min-width:766px)]:hidden"
        >
          <FaBars size={24} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`${
          open ? "translate-x-0" : "translate-x-full"
        } fixed top-0 right-0 h-full w-64 bg-[#161616] transition-transform duration-300 z-40`}
      >
        <div className="p-6 flex justify-end">
          <button onClick={() => setOpen(false)} className="text-white">
            <FaTimes size={24} />
          </button>
        </div>
        <nav className="flex flex-col px-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className="text-white hover:text-yellow-500"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => setInstOpen((prev) => !prev)}
            className="flex justify-between items-center w-full text-white hover:text-yellow-500"
          >
            Institucional {instOpen ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {instOpen && (
            <div className="pl-4 space-y-2">
              {INSTITUTIONAL.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-gray-300 hover:text-yellow-500"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
          <Link
            to="https://wa.me/5541997221455"
            target="_blank"
            onClick={() => setOpen(false)}
            className="text-white hover:text-yellow-500 mt-auto"
          >
            Contato
          </Link>
          <Link
            to="https://wa.me/5541997221455"
            target="_blank"
            onClick={() => setOpen(false)}
          >
            <button className="w-full mt-4 px-4 py-2 rounded-lg font-semibold border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black">
              Abra sua conta
            </button>
          </Link>
        </nav>
      </div>
    </nav>
  );
};

export default Navbar;
