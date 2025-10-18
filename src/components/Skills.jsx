export default function Skills() {
  const habilidades = [
    {
      categoria: 'Frontend',
      tecnologias: [
        { nombre: 'React', nivel: 90, color: 'bg-blue-500' },
        { nombre: 'JavaScript', nivel: 85, color: 'bg-yellow-500' },
        { nombre: 'TypeScript', nivel: 80, color: 'bg-blue-600' },
        { nombre: 'HTML/CSS', nivel: 90, color: 'bg-orange-500' },
        { nombre: 'Tailwind CSS', nivel: 85, color: 'bg-teal-500' },
        { nombre: 'Vue.js', nivel: 75, color: 'bg-green-500' }
      ]
    },
    {
      categoria: 'Backend',
      tecnologias: [
        { nombre: 'Node.js', nivel: 85, color: 'bg-green-600' },
        { nombre: 'Python', nivel: 80, color: 'bg-yellow-400' },
        { nombre: 'Express.js', nivel: 85, color: 'bg-gray-600' },
        { nombre: 'FastAPI', nivel: 75, color: 'bg-teal-600' },
        { nombre: 'PostgreSQL', nivel: 80, color: 'bg-blue-700' },
        { nombre: 'MongoDB', nivel: 75, color: 'bg-green-700' }
      ]
    },
    {
      categoria: 'Herramientas',
      tecnologias: [
        { nombre: 'Git', nivel: 90, color: 'bg-red-500' },
        { nombre: 'Docker', nivel: 75, color: 'bg-blue-400' },
        { nombre: 'AWS', nivel: 70, color: 'bg-orange-400' },
        { nombre: 'Linux', nivel: 80, color: 'bg-gray-800' },
        { nombre: 'VS Code', nivel: 90, color: 'bg-blue-500' },
        { nombre: 'Figma', nivel: 70, color: 'bg-purple-500' }
      ]
    }
  ];

  const otrasHabilidades = [
    'RESTful APIs',
    'GraphQL',
    'Microservicios',
    'CI/CD',
    'Testing (Jest, Cypress)',
    'Scrum/Agile',
    'Responsive Design',
    'Performance Optimization'
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Mis tareas
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Tecnologías y herramientas que domino para crear soluciones excepcionales
        </p>
      </div>

      {/* Habilidades técnicas con barras de progreso */}
      <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
        {habilidades.map((categoria, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
              {categoria.categoria}
            </h3>

            <div className="space-y-4">
              {categoria.tecnologias.map((tecnologia, techIndex) => (
                <div key={techIndex}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {tecnologia.nombre}
                    </span>
                    <span className="text-sm text-gray-500">
                      {tecnologia.nivel}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ${tecnologia.color}`}
                      style={{ width: `${tecnologia.nivel}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Otras habilidades */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-lg">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Otras Habilidades
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {otrasHabilidades.map((habilidad, index) => (
            <div
              key={index}
              className="bg-white px-4 py-3 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <span className="text-gray-700 text-sm font-medium">
                {habilidad}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Certificaciones o logros */}
      <div className="text-center">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">
          Certificaciones y Logros
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              AWS Certified Developer
            </h4>
            <p className="text-gray-600 text-sm">
              Certificación en desarrollo de aplicaciones en la nube con AWS
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              React Advanced Patterns
            </h4>
            <p className="text-gray-600 text-sm">
              Especialización en patrones avanzados de React y optimización
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              5+ Años de Experiencia
            </h4>
            <p className="text-gray-600 text-sm">
              Más de 5 años desarrollando aplicaciones web y móviles
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}