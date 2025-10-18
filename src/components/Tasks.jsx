export default function Tasks() {
  const tareas = Array.from({ length: 11 }, (_, index) => index + 1);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Mis tareas
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Aquí esta el espacio de las tareas que he completado
        </p>
      </div>

      <div className="grid gap-4 max-w-4xl mx-auto">
        {tareas.map((numero) => (
          <div
            key={numero}
            className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors duration-200"
          >
            <div className="text-gray-500">
              <span className="text-2xl font-bold">
                {numero === 1 ? 'Tarea 1.1. - Calculadora - Unit Test' : numero === 2 ? 'Tarea 1.2. - Mapa conceptual e investigación' : numero === 3 ? 'Tarea 2: Análisis crítico del aseguramiento de la calidad de software basado en estándares internacionales y buenas prácticas' : numero === 4 ? 'Tarea 3: Guia OWASP, Investigación Planes y Casos de prueba' : numero === 5 ? 'Tarea 4: Tipos de prueba' : numero === 6 ? 'Tarea 5: Tecnicas de pruebas' : numero === 7 ? 'Tarea 6: Unit test - JS/TS' : `Tarea ${numero}`}
              </span>
              <p className="text-sm mt-2">
                {numero === 1 ? 'Proyecto de calculadora con pruebas unitarias' : numero === 2 ? 'Elaboración de mapa conceptual e Investigación de aserciones "chai"' : numero === 3 ? 'Análisis crítico del aseguramiento de la calidad de software basado en estándares internacionales y buenas prácticas' : numero === 4 ? 'Guia OWASP, Investigación Planes y Casos de prueba' : numero === 5 ? 'Tipos de prueba' : numero === 6 ? 'Tecnicas de pruebas' : numero === 7 ? 'Unit test - JS/TS' : 'Espacio para describir la tarea completada'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}