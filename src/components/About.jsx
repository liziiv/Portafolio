export default function About() {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Sobre Mí
        </h2>

        <p className="text-lg text-gray-600 leading-relaxed">
          Soy una estudiante de Ingeniería en Sistemas que cursa el quinto año. Me gusta ir aprendiendo un poco de todo.
        </p>

        <p className="text-lg text-gray-600 leading-relaxed">
          En la trayectoria de mis años de universidad me han enseñado muchas cosas valiosas para poder mejorar mis habilidades.
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">5+</div>
            <div className="text-sm text-gray-600">Años de estudio</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">11+</div>
            <div className="text-sm text-gray-600">Proyectos de curso</div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Lo que me apasiona
          </h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Programación
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Aprendizaje continuo de nuevas tecnologías
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Trabajos en donde desempeñe mis conocimientos
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              Pruebas de Problemas
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Educación
          </h3>
          <div className="space-y-3">
            <div>
              <div className="font-semibold text-gray-800">Ingeniería en Sistemas</div>
              <div className="text-sm text-gray-600">Universidad 2020-2025</div>
            </div>
            <div>
              <div className="font-semibold text-gray-800">Certificados en Freedcodecamp</div>
              <div className="text-sm text-gray-600"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}