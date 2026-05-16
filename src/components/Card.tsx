type TCard = {
  darktheme: boolean;
  title: String;
  subtitle: String;
};

const Card = ({ darktheme, title, subtitle }: TCard) => {
  return (
    <div
      className={`${darktheme ? "glass-bg" : " "} bg-slate-50 rounded-md text-center p-5 shadow-md`}
    >
      <h1 className="text-4xl text-[#ECCB10] dark:text-[#0966BD] font-bold">
        {title}
      </h1>
      <p className="text-primary">{subtitle}</p>
    </div>
  );
};

export default Card;
