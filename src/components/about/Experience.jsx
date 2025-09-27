import React from "react";
import { FaBackspace, FaBook, FaUser } from "react-icons/fa";

function Experience() {
  const list = [
    {
      id: 1,
      icon: <FaUser size={22} className="text-primary" />,
      nbr: "250",
      title: "CLIENTS SATISFAITS",
    },
    {
      id: 2,
      icon: <FaBackspace size={22} className="text-primary" />,
      nbr: "120",
      title: "TRAVAILLEURS",
    },
    // {
    //   id: 3,
    //   icon: <FaBook size={22} className="text-primary" />,
    //   nbr: "80",
    //   title: "ÉTUDIANTS",
    // },
    {
      id: 4,
      icon: <FaUser size={22} className="text-primary" />,
      nbr: "50",
      title: "TOURISTES",
    },
  ];
  return (
    <div>
      <div className="w-full bg-blue-950 py-16 px-4 flex justify-center items-center">
        <div className="max-w-5xl flex flex-col gap-8 text-center">
          {/* Titre */}
          <h2 className="text-white font-bold md:text-4xl text-2xl uppercase tracking-wide">
            Comment Nous Aidons
          </h2>

          {/* Texte */}
          <p className="text-white text-sm md:text-base leading-relaxed md:leading-7 opacity-90">
            Chez <span className="font-semibold text-[#f97316]">BERTI</span>, nous accompagnons nos clients
            dans la réalisation de projets industriels et d’infrastructures en alliant
            <span className="font-semibold"> expertise technique</span> et
            <span className="font-semibold"> fiabilité</span>.
          </p>

          <p className="text-white text-sm md:text-base leading-relaxed md:leading-7 opacity-90">
            Nous intervenons dans la <span className="font-semibold text-[#f97316]">construction métallique</span>,
            la <span className="font-semibold text-[#f97316]">maintenance industrielle</span> et le
            <span className="font-semibold text-[#f97316]"> génie civil</span>, avec des solutions adaptées à vos besoins.
          </p>

          <p className="text-white text-sm md:text-base leading-relaxed md:leading-7 opacity-90">
            De l’étude à la mise en œuvre, en passant par la protection contre la corrosion,
            le sablage/peinture et le montage d’équipements, nous assurons un suivi rigoureux
            et des prestations de qualité.
          </p>

          <p className="text-white text-sm md:text-base leading-relaxed md:leading-7 opacity-90">
            Notre objectif est simple : garantir la <span className="font-semibold text-[#f97316]">performance</span>,
            la <span className="font-semibold text-[#f97316]">sécurité</span> et la
            <span className="font-semibold text-[#f97316]">durabilité</span> de vos installations tout en vous permettant
            de vous concentrer sur votre cœur de métier.
          </p>
        </div>
      </div>

      {/* <div className="lg:px-[110px] px-4 lg:h-60 bg-white">
        <div className="w-full h-full bg-white shadow-xl rounded-lg transform lg:-translate-y-28 -translate-y-5 grid lg:grid-cols-4 md:grid-cols-2  grid-cols-2 md:gap-10 items-center md:p-10 py-5 lg:py-0">
          {list.map((item) => {
            return (
              <div className="md:w-72 flex flex-col ">
                <div className="flex flex-col justify-center items-center">
                  <div className="h-16 w-16 rounded-full bg-gray-100 flex justify-center items-center">
                    {item.icon}
                  </div>
                </div>
                <div className="font-bold text-primary text-[1.4em] md:text-[3em] text-center  ">
                  {item.nbr}
                </div>
                <div className="text-sm md:text-xl text-center">
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>
      </div> */}
    </div>
  );
}

export default Experience;
