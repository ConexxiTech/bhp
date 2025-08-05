type Partner = {
  logo: string;
  title: string;
  description: string;
};

const PartnerCard: React.FC<Partner> = ({ logo, title, description }) => (
  <div className="max-w-md mx-auto flex flex-col items-center text-center space-y-4">
    <img src={logo} alt={title} className="w-30 h-30 object-contain rounded-full" />
    <h3 className="text-black text-xl font-bold uppercase">{title}</h3>
    <p className="text-base text-black">{description}</p>
  </div>
);

export default PartnerCard;
