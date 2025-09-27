import React from "react";
import about2 from "../../images/about2.jpeg";
import { FaAngleRight } from "react-icons/fa";

function Confiance() {
  return (
    <div className="pb-28 bg-white  container lg:mt-20">
      <div className="w-full lg:h-96 md:h-[500px] h-screen md:gap-0 gap-14 flex md:flex-row flex-col items-center  ">
        <div className="md:w-1/2 h-80 md:pr-20 flex  items-center  ">
          <div className=" w-full flex flex-col gap-5">
            <div className="text-[1.5em] md:text-[2.5em] font-[700] text-blue-950">
              Notre Parcours
            </div>
            <div className="text-blue-950 font-[100] text-justify spacing-10">
              Depuis sa création, <span className="font-[600]">BERTI</span> s’engage à offrir des solutions fiables et
              durables dans les domaines de la <span className="font-[600]">construction métallique</span>,
              de la <span className="font-[600]">maintenance industrielle</span> et du
              <span className="font-[600]"> génie civil</span>.
              Grâce à une expertise éprouvée et une équipe qualifiée, nous concevons, réalisons et
              assurons le suivi de projets industriels et d’infrastructures avec un haut niveau de qualité.

              Notre mission est de répondre aux besoins des entreprises et des particuliers en garantissant
              sécurité, performance et innovation dans chaque intervention.
              Aujourd’hui, nous sommes fiers de collaborer avec de grands acteurs tels que
              <span className="font-[600]"> CIMENCAM, CIMAF, EGIN, le Port Autonome de Kribi</span> et bien d’autres,
              tout en accompagnant également des particuliers.

              Chez <span className="font-[600]">BERTI</span>, chaque projet est une opportunité de bâtir un avenir
              industriel solide et durable.
            </div>
            <div>
              <button className="py-5 px-4 w-60 bg-blue-950 rounded-[10px] text-white font-[500] flex items-center gap-2 justify-center">
                Prendre rendez-vous
                <FaAngleRight />
              </button>
            </div>
          </div>
        </div>
        <div className="md:w-[50%] mt-16 md:mt-0 md:h-full h-80 relative">
          <div className="w-full h-full bg-[#c22d0b] transform translate-x-5 translate-y-5 absolute"></div>
          <div className="w-full h-full absolute ">
            <img
              src={about2}
              className="h-full w-full object-cover object-center"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Confiance;
