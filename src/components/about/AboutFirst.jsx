import React from "react";
// import about from "../assets/contact1.png";
// import { PrimaryButton } from "../Components/Buttons";
import style from "./about.module.css";
import { PrimaryButton } from "../Buttons";

function AboutFirst() {
  return (
    <div className="container w-full md:h-[700px] pt-36 pb-10 flex md:flex-row flex-col bg-white gap-10 md:gap-0">
      <div className="md:w-1/2 h-full relative">
        <div className="w-full h-full absolute"></div>
        <div className={`w-full h-full ${style.about}`}>
          {/* <img
            src={about}
            alt=""
            className="h-[500px] w-full object-cover object-center"
          /> */}
        </div>
      </div>
      <div className="flex items-center md:w-1/2 h-full ">
        <div className="flex flex-col md:pl-20 gap-7">
          <div className="flex gap-5 items-center">
            <div className="h-[2px] w-14 bg-[#c22d0b]"></div>
            <div>A PROPOS DE NOUS</div>
          </div>
          {/* <div className="text-[2em] font-[500] text-justify text-primary">
            Que faisons nous?
          </div> */}
          <div className="font-[200] text-blue-950 text-[16px] ">
            En abrégé BERTI-GC, le Bureau d’Etude et de Réalisation des Travaux Industriels et
            Génie Civil basé à Douala Cameroun est une société qui se définit comme étant le terminal de
            l’ingénierie en maintenance industrielle, construction métallique, génie civil et aussi dans les
            consultations pour formation et conseil (bureau d’études). Il propose des solutions innovantes
            personnalisées et adaptées, incluant l’ingénierie, le déploiement, la validation et la maintenance.
            Cette entreprise voit le jour à partir du 1er Janvier 2020 et exerce sur toute l’étendue du
            territoire national
          </div>
          <div>
            <PrimaryButton title="Voir Nos Services" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutFirst;
