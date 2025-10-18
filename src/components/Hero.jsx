export default function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-6xl mx-auto">
      {/* Image on the left with medium margin */}
      <div className="w-64 h-64 bg-white rounded-lg flex items-center justify-center shadow-xl flex-shrink-0 ml-0 md:ml-8">
        <img
          src="/Images/LOGO UNIVERSIDAD 2.png"
          alt="Logo Universidad Mariano Gálvez"
          className="w-56 h-56 object-contain rounded-lg"
        />
      </div>

      {/* Text content on the right */}
      <div className="text-center md:text-center space-y-6 flex-1">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          ¡Hola! soy, <span className="text-blue-600">Reyna Vásquez</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 max-w-2xl">
          Estudiante de la Universidad Mariano Gálvez de Guatemala.<br />
          Mi carnet es: 1790 - 21 - 340
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Contactar
          </button>
        </div>
      </div>

    </div>
  );
}