import { useState } from 'react';
import SistemaLoRaMap from '../components/Map';
import type { NodoData, MisionData, EventoData } from '../types/map';

export default function Example() {
  const [alertasActivas, setAlertasActivas] = useState<EventoData[]>([
    {
      tipo_evento: "crítico",
      descripcion: "Sensor de nivel fuera de rango - Nodo Zona Sur",
      estado: "pendiente",
      fecha_creacion: "2024-01-15 09:20:00"
    },
    {
      tipo_evento: "alerta",
      descripcion: "Batería baja en Nodo Zona Norte",
      estado: "en_proceso",
      fecha_creacion: "2024-01-15 08:45:00"
    }
  ]);

  const [equiposMovilizados, setEquiposMovilizados] = useState<MisionData[]>([
    {
      id_mision: 101,
      equipo: "Equipo Médico Móvil",
      estado: "en_progreso",
      suministros: [
        { nombre: "Botiquín de emergencia", tipo: "medicamento", cantidad: 2 },
        { nombre: "Agua potable", tipo: "alimento", cantidad: 50 }
      ],
      timestamp: "2024-01-15 10:00:00"
    },
    {
      id_mision: 102,
      equipo: "Brigada de Rescate",
      estado: "en_progreso",
      suministros: [
        { nombre: "Chalecos salvavidas", tipo: "equipo", cantidad: 10 },
        { nombre: "Cuerdas de rescate", tipo: "equipo", cantidad: 5 }
      ],
      timestamp: "2024-01-15 09:30:00"
    }
  ]);

  const [ultimasNovedades, setUltimasNovedades] = useState([
    {
      id: 1,
      tipo: "actualización",
      mensaje: "Equipo Médico Móvil ha llegado a la zona afectada",
      timestamp: "2024-01-15 10:25:00",
      prioridad: "media"
    },
    {
      id: 2,
      tipo: "alerta",
      mensaje: "Nuevo reporte de inundación en sector noroeste",
      timestamp: "2024-01-15 10:15:00",
      prioridad: "alta"
    },
    {
      id: 3,
      tipo: "información",
      mensaje: "Todos los sensores de la zona norte operativos",
      timestamp: "2024-01-15 10:10:00",
      prioridad: "baja"
    }
  ]);

  const [desastresActivos, setDesastresActivos] = useState([
    {
      id: 1,
      tipo: "inundación",
      ubicacion: "Zona Sur - Managua",
      severidad: "alta",
      fecha_inicio: "2024-01-15 08:00:00",
      estado: "activo",
      equipos_asignados: 2
    },
    {
      id: 2,
      tipo: "deslizamiento",
      ubicacion: "Zona Norte - Colinas",
      severidad: "media",
      fecha_inicio: "2024-01-15 07:30:00",
      estado: "monitoreando",
      equipos_asignados: 1
    }
  ]);

  const handleResolverAlerta = (index: number) => {
    const nuevasAlertas = alertasActivas.filter((_, i) => i !== index);
    setAlertasActivas(nuevasAlertas);
  };

  const getSeverityColor = (severidad: string) => {
    switch (severidad) {
      case 'alta': return 'bg-red-100 border-red-400 text-red-800';
      case 'media': return 'bg-yellow-100 border-yellow-400 text-yellow-800';
      case 'baja': return 'bg-green-100 border-green-400 text-green-800';
      default: return 'bg-gray-100 border-gray-400 text-gray-800';
    }
  };

  const getEventColor = (tipo: string) => {
    switch (tipo) {
      case 'crítico': return 'bg-red-50 border-red-200';
      case 'alerta': return 'bg-yellow-50 border-yellow-200';
      case 'advertencia': return 'bg-orange-50 border-orange-200';
      default: return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mapa - Ocupa 2/3 del ancho */}
      <div className="flex-1 h-full">
        <SistemaLoRaMap />
      </div>

      {/* Panel de Monitoreo - Ocupa 1/3 del ancho */}
      <div className="w-1/3 h-full overflow-y-auto bg-white border-l border-gray-200">
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Centro de Monitoreo</h1>
            <p className="text-gray-600">Sistema LoRa - Tiempo Real</p>
            <div className="mt-2 flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-500">Sistema activo</span>
            </div>
          </div>

          {/* Alertas Activas */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-700">Alertas Activas</h2>
              <span className="bg-red-500 text-white text-sm px-2 py-1 rounded-full">
                {alertasActivas.length}
              </span>
            </div>
            <div className="space-y-3">
              {alertasActivas.map((alerta, index) => (
                <div 
                  key={index}
                  className={`p-3 border-l-4 rounded-r ${getEventColor(alerta.tipo_evento)} ${
                    alerta.tipo_evento === 'crítico' ? 'border-l-red-500' : 
                    alerta.tipo_evento === 'alerta' ? 'border-l-yellow-500' : 'border-l-blue-500'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        alerta.tipo_evento === 'crítico' ? 'bg-red-100 text-red-800' : 
                        alerta.tipo_evento === 'alerta' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {alerta.tipo_evento.toUpperCase()}
                      </span>
                      <p className="mt-1 text-sm text-gray-700">{alerta.descripcion}</p>
                      <p className="text-xs text-gray-500 mt-1">{alerta.fecha_creacion}</p>
                    </div>
                    <button 
                      onClick={() => handleResolverAlerta(index)}
                      className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded transition-colors"
                    >
                      Resolver
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipos Movilizados */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Equipos Movilizados</h2>
            <div className="space-y-3">
              {equiposMovilizados.map((equipo, index) => (
                <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-blue-800">{equipo.equipo}</h3>
                      <p className="text-sm text-blue-600">Misión #{equipo.id_mision}</p>
                      <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${
                        equipo.estado === 'en_progreso' ? 'bg-orange-100 text-orange-800' : 
                        equipo.estado === 'completada' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {equipo.estado.replace('_', ' ')}
                      </span>
                    </div>
                    <span className="text-xs text-blue-600">{equipo.timestamp}</span>
                  </div>
                  <div className="mt-2">
                    <p className="text-xs font-medium text-blue-700">Suministros:</p>
                    <ul className="text-xs text-blue-600 mt-1">
                      {equipo.suministros.map((sum, idx) => (
                        <li key={idx}>• {sum.nombre} ({sum.cantidad})</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desastres en Atención */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Desastres en Atención</h2>
            <div className="space-y-3">
              {desastresActivos.map((desastre, index) => (
                <div 
                  key={index}
                  className={`border rounded-lg p-3 ${getSeverityColor(desastre.severidad)}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium capitalize">{desastre.tipo}</h3>
                      <p className="text-sm opacity-75">{desastre.ubicacion}</p>
                    </div>
                    <span className="text-xs bg-white px-2 py-1 rounded-full capitalize">
                      {desastre.estado}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between text-xs">
                    <span>Inicio: {desastre.fecha_inicio.split(' ')[1]}</span>
                    <span>Equipos: {desastre.equipos_asignados}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Últimas Novedades */}
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Últimas Novedades</h2>
            <div className="space-y-2">
              {ultimasNovedades.map((novedad) => (
                <div 
                  key={novedad.id}
                  className="border-l-4 border-gray-300 pl-3 py-2 bg-gray-50 rounded-r"
                >
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-gray-700 flex-1">{novedad.mensaje}</p>
                    <span className="text-xs text-gray-500 ml-2 whitespace-nowrap">
                      {novedad.timestamp.split(' ')[1]}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs capitalize text-gray-500">{novedad.tipo}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      novedad.prioridad === 'alta' ? 'bg-red-100 text-red-800' :
                      novedad.prioridad === 'media' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {novedad.prioridad}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Estadísticas Rápidas */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-xs text-green-700">Nodos Activos</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-xs text-blue-700">Equipos Activos</div>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-orange-600">12</div>
              <div className="text-xs text-orange-700">Sensores</div>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-purple-600">45</div>
              <div className="text-xs text-purple-700">Lecturas/h</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}