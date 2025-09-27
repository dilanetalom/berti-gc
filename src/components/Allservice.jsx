import React from "react";
import { Link } from "react-router-dom";
import { FaIndustry, FaTools, FaBuilding } from "react-icons/fa";

function Allservice() {
  const list = [
    {
      id: 1,
      title: "Construction métallique",
      icon: FaIndustry,
      path: "/express",
      description: [
        "Plans de charpentes métalliques",
        "Exécution des travaux",
        "Tuyauterie & soudure",
        "Sablage & peinture",
        "Protection contre la corrosion",
      ],
    },
    {
      id: 2,
      title: "Maintenance industrielle",
      icon: FaTools,
      path: "/express",
      description: [
        "Diagnostic et intervention sur les équipements",
        "Montage et suivi des installations",
        "Vulcanisation",
        "Formation technique",
        "Mise à disposition du personnel",
      ],
    },
    {
      id: 3,
      title: "Génie civil",
      icon: FaBuilding,
      path: "/express",
      description: [
        "Étude des ouvrages en béton armé",
        "Construction de bâtiments",
        "Suivi et contrôle de chantiers",
        "Travaux pour particuliers et entreprises",
      ],
    },
  ];

  return (
    <div className="w-full bg-white py-12 lg:px-[180px] px-4 flex flex-col gap-10">
      {/* Titre */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
          Nos Services
        </h2>
        <p className="text-gray-600 mt-2">
          Expertise dans la construction métallique, la maintenance industrielle et le génie civil
        </p>
      </div>

      {/* Grid */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
        {list.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="group border border-gray-200 cursor-pointer rounded-xl shadow-md p-6 flex flex-col justify-between hover:bg-[#c22d0b] transition-all duration-300"
            >
              <div className="flex flex-col gap-4">
                {/* Icône */}
                <div className="flex justify-center">
                  <Icon className="text-4xl text-[#c22d0b] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Titre */}
                <h3 className="text-xl font-semibold text-center text-blue-950 group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Liste des tâches */}
                <ul className="list-disc list-inside text-sm text-gray-600 group-hover:text-gray-100 space-y-1">
                  {item.description.map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              </div>

              {/* Bouton */}
              <div className="mt-6 flex justify-center">
                <Link
                  to={item.path}
                  className="px-4 py-2 text-sm font-medium text-[#c22d0b] border border-[#c22d0b] rounded-full group-hover:bg-white group-hover:text-[#c22d0b] transition-all duration-300"
                >
                  En savoir plus
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Allservice;
