import React from "react";

export default function TarjetaPresentacion() {
  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-gradient-to-b from-neutral-900 to-neutral-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-neutral-700">
      <div className="flex flex-col items-center text-center">
        <img
          src="https://images.imagenmia.com/model_version/bbfea91410ef7994cfefde4a33e032f3aebf7b90dda683f7fa32ea2685d2e7bb/1723819204347-output.jpg"
          alt="Foto de perfil"
          className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-yellow-500 shadow-md"
        />
        <h2 className="text-2xl font-bold text-yellow-400">Harold Sánchez</h2>
        <p className="text-yellow-300 font-medium mb-3">Desarrollador Web</p>
        <p className="text-neutral-300 mb-4">
          Apasionado por la tecnología, el diseño y la innovación.  
          Busco crear soluciones digitales con impacto real.
        </p>
        <div className="w-full border-t border-neutral-700 my-3" />
        <h3 className="text-lg font-semibold text-yellow-400 mb-2">Sobre mí</h3>
        <p className="text-neutral-300">
          📍 Medellín, Colombia <br />
          🎧 Me encanta el café, la música  y el arte digital.<br/>
          ⚽ Me gusta el futbol y mi equipo es el Nacional y Barcelona.
        </p>
      </div>
    </div>
  );
}







