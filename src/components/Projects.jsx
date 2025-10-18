import { useState } from 'react';

export default function Projects() {
  const [filter, setFilter] = useState('todos');

  const proyectos = [
    {
      id: 1,
      titulo: 'E-commerce Platform',
      descripcion: 'Plataforma de comercio electrónico completa con React, Node.js y MongoDB',
      categoria: 'web',
      tecnologias: ['React', 'Node.js', 'MongoDB', 'Express'],
      imagen: '/api/placeholder/400/250',
      demo: '#',
      codigo: '#',
      estado: 'completado'
    },
    {
      id: 2,
      titulo: 'Aplicación Móvil de Tareas',
      descripcion: 'App móvil para gestión de tareas con React Native y Firebase',
      categoria: 'movil',
      tecnologias: ['React Native', 'Firebase', 'Redux'],
      imagen: '/api/placeholder/400/250',
      demo: '#',
      codigo: '#',
      estado: 'completado'
    },
    {
      id: 3,
      titulo: 'Sistema de Gestión Escolar',
      descripcion: 'Plataforma web para gestión administrativa de instituciones educativas',
      categoria: 'web',
      tecnologias: ['Vue.js', 'Laravel', 'MySQL', 'Docker'],
      imagen: '/api/placeholder/400/250',
      demo: '#',
      codigo: '#',
      estado: 'en-progreso'
    },
    {
      id: 4,
      titulo: 'API REST para IoT',
      descripcion: 'API RESTful para gestión de dispositivos IoT con autenticación JWT',
      categoria: 'backend',
      tecnologias: ['Python', 'FastAPI', 'PostgreSQL', 'JWT'],
      imagen: '/api/placeholder/400/250',
      demo: '#',
      codigo: '#',
      estado: 'completado'
    },
    {
      id: 5,
      titulo: 'Dashboard Analytics',
      descripcion: 'Panel de análisis de datos con gráficos interactivos y reportes',
      categoria: 'web',
      tecnologias: ['React', 'D3.js', 'TypeScript', 'Tailwind CSS'],
      imagen: '/api/placeholder/400/250',
      demo: '#',
      codigo: '#',
      estado: 'planificado'
    },
    {
      id: 6,
      titulo: 'Chat en Tiempo Real',
      descripcion: 'Aplicación de mensajería instantánea con Socket.io y React',
      categoria: 'web',
      tecnologias: ['React', 'Socket.io', 'Node.js', 'Redis'],
      imagen: '/api/placeholder/400/250',
      demo: '#',
      codigo: '#',
      estado: 'completado'
    }
  ];

  const categorias = [
    { id: 'todos', nombre: 'Todos los proyectos' },
    { id: 'web', nombre: 'Desarrollo Web' },
    { id: 'movil', nombre: 'Aplicaciones Móviles' },
    { id: 'backend', nombre: 'Backend' }
  ];

  const estados = {
    'completado': { label: 'Completado', color: 'bg-green-100 text-green-800' },
    'en-progreso': { label: 'En Progreso', color: 'bg-yellow-100 text-yellow-800' },
    'planificado': { label: 'Planificado', color: 'bg-blue-100 text-blue-800' }
  };

  const proyectosFiltrados = filter === 'todos'
    ? proyectos
    : proyectos.filter(proyecto => proyecto.categoria === filter);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Mis Proyectos
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Una colección de proyectos que demuestran mis habilidades y experiencia en diferentes tecnologías
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap justify-center gap-4">
        {categorias.map(categoria => (
          <button
            key={categoria.id}
            onClick={() => setFilter(categoria.id)}
            className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
              filter === categoria.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {categoria.nombre}
          </button>
        ))}
      </div>

      {/* Grid de proyectos */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {proyectosFiltrados.map(proyecto => (
          <div key={proyecto.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500 relative">
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-lg font-semibold">{proyecto.titulo}</span>
              </div>
              <div className="absolute top-4 right-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${estados[proyecto.estado].color}`}>
                  {estados[proyecto.estado].label}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {proyecto.titulo}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {proyecto.descripcion}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Tecnologías:</h4>
                <div className="flex flex-wrap gap-2">
                  {proyecto.tecnologias.map(tecnologia => (
                    <span
                      key={tecnologia}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md"
                    >
                      {tecnologia}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200">
                  Ver Demo
                </button>
                <button className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors duration-200">
                  Código
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {proyectosFiltrados.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No hay proyectos en esta categoría aún.</p>
        </div>
      )}
    </div>
  );
}