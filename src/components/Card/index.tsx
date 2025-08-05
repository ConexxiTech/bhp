import React from "react";

type CardProps = {
  title: string | React.ReactNode;
  description: string | React.ReactNode;
  imageSrc: string;
  reverse?: boolean;
};

const Card: React.FC<CardProps> = ({
  title,
  description,
  imageSrc,
  reverse = false,
}) => {
  const containerBg = reverse ? "bg-white" : "bg-[#161616]";
  const textColor = reverse ? "text-black" : "text-white";
  const descColor = reverse ? "text-gray-700" : "text-gray-300";

  return (
    <section className={`${containerBg} py-12`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-8">
        {/* Imagem */}
        <div
          className={`${
            reverse ? "md:order-2" : ""
          } md:w-1/2 flex justify-center`}
        >
          <img
            src={imageSrc}
            alt={typeof title === "string" ? title : ""}
            className="w-full max-w-[448px] h-auto rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Texto */}
        <div className={`${reverse ? "md:order-1" : ""} md:w-1/2`}>
          <h2 className={`text-3xl font-bold mb-4 ${textColor}`}>{title}</h2>
          <p className={`text-lg leading-relaxed ${descColor}`}>
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Card;
