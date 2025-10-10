 import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import { useEffect, useState } from 'react';
import * as L from 'leaflet';
import 'leaflet-routing-machine';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Iconos personalizados
const nodeIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
  iconSize: [32, 32],
});

const centralIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/619/619032.png",
  iconSize: [40, 40],
});

const equipoIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/284/284770.png",
  iconSize: [35, 35],
});

// Define proper types for coordinates
type LatLngTuple = [number, number];

interface RoutingProps {
  waypoints: LatLngTuple[];
  misionData?: MisionData;
}

interface MisionData {
  id_mision: number;
  equipo: string;
  estado: string;
  suministros: Suministro[];
  timestamp: string;
}

interface Suministro {
  nombre: string;
  tipo: string;
  cantidad: number;
}

interface NodoData {
  id_nodo: number;
  nombre: string;
  estado: string;
  tipo_energia: string;
  sensores: SensorData[];
  ultimas_lecturas: LecturaData[];
  eventos_recientes: EventoData[];
}

interface SensorData {
  tipo: string;
  estado: string;
  unidad_medida: string;
}

interface LecturaData {
  tipo: string;
  valor: number;
  unidad: string;
  fecha_hora: string;
  calidad_dato: string;
}

interface EventoData {
  tipo_evento: string;
  descripcion: string;
  estado: string;
  fecha_creacion: string;
}

function Routing({ waypoints, misionData }: any) {
  const map = useMap();
  const [rutaData, setRutaData] = useState<any>(null);

  useEffect(() => {
    if (!waypoints || waypoints.length < 2) return;

    try {
      const routingControl = L.Routing.control({
        waypoints: waypoints.map((wp: [number, number]) => L.latLng(wp[0], wp[1])),
        lineOptions: {
          styles: [{ 
            color: misionData ? "#ff6b35" : "blue", 
            weight: 6, 
            opacity: 0.7 
          }],
          extendToWaypoints: false,
          missingRouteTolerance: 0
        },
        routeWhileDragging: false,
        addWaypoints: false,
        showAlternatives: false,
        fitSelectedRoutes: false,
        show: false
      }).addTo(map);

      routingControl.on('routesfound', function(e) {
        const routes = e.routes;
        if (routes && routes.length > 0) {
          const route = routes[0];
          setRutaData({
            distancia: (route.summary.totalDistance / 1000).toFixed(2),
            tiempo: (route.summary.totalTime / 60).toFixed(1),
            instrucciones: route.instructions
          });
        }
      });

      return () => {
        try {
          map.removeControl(routingControl);
        } catch (error) {
          console.warn('Error cleaning routing control');
        }
      };
    } catch (error) {
      console.warn('Routing not available, using straight lines');
      // Dibujar línea recta como fallback
      const polyline = L.polyline(waypoints, {
        color: misionData ? "#ff6b35" : "blue",
        weight: 4,
        opacity: 0.6,
        dashArray: '10, 10'
      }).addTo(map);

      return () => {
        map.removeLayer(polyline);
      };
    }
  }, [map, waypoints, misionData]);

  return null;
}

function NodoPopup({ nodoData }: { nodoData: NodoData }) {
  return (
    <div style={{ minWidth: '250px' }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>{nodoData.nombre}</h4>
      
      <div style={{ marginBottom: '10px' }}>
        <strong>Estado:</strong> <span style={{ 
          color: nodoData.estado === 'activo' ? 'green' : 
                 nodoData.estado === 'error' ? 'red' : 'orange'
        }}>{nodoData.estado}</span><br/>
        <strong>Energía:</strong> {nodoData.tipo_energia}
      </div>

      {nodoData.ultimas_lecturas.length > 0 && (
        <div style={{ marginBottom: '10px' }}>
          <strong>Últimas lecturas:</strong>
          {nodoData.ultimas_lecturas.map((lectura, idx) => (
            <div key={idx} style={{ 
              fontSize: '12px', 
              padding: '2px 0',
              borderBottom: '1px solid #eee'
            }}>
              {lectura.tipo}: {lectura.valor} {lectura.unidad} 
              <span style={{ 
                color: lectura.calidad_dato === 'buena' ? 'green' : 
                       lectura.calidad_dato === 'regular' ? 'orange' : 'red',
                float: 'right'
              }}>
                ●
              </span>
            </div>
          ))}
        </div>
      )}

      {nodoData.eventos_recientes.length > 0 && (
        <div>
          <strong>Eventos recientes:</strong>
          {nodoData.eventos_recientes.map((evento, idx) => (
            <div key={idx} style={{ 
              fontSize: '11px',
              padding: '3px',
              margin: '2px 0',
              background: evento.tipo_evento === 'crítico' ? '#ffe6e6' : 
                         evento.tipo_evento === 'alerta' ? '#fff3cd' : '#e6f3ff',
              borderRadius: '3px'
            }}>
              {evento.tipo_evento}: {evento.descripcion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SistemaLoRaMap() {
  const central: LatLngTuple = [12.1328, -86.2504];
  
  // Datos de ejemplo basados en tu modelo
  const nodosData: NodoData[] = [
    {
      id_nodo: 1,
      nombre: "Nodo Zona Norte",
      estado: "activo",
      tipo_energia: "solar",
      sensores: [
        { tipo: "temperatura", estado: "activo", unidad_medida: "°C" },
        { tipo: "humedad", estado: "activo", unidad_medida: "%" }
      ],
      ultimas_lecturas: [
        { tipo: "temperatura", valor: 28.5, unidad: "°C", fecha_hora: "2024-01-15 10:30:00", calidad_dato: "buena" },
        { tipo: "humedad", valor: 65, unidad: "%", fecha_hora: "2024-01-15 10:30:00", calidad_dato: "buena" }
      ],
      eventos_recientes: []
    },
    {
      id_nodo: 2,
      nombre: "Nodo Zona Sur",
      estado: "error",
      tipo_energia: "batería",
      sensores: [
        { tipo: "nivel", estado: "inactivo", unidad_medida: "m" },
        { tipo: "vibracion", estado: "activo", unidad_medida: "Hz" }
      ],
      ultimas_lecturas: [
        { tipo: "vibracion", valor: 0, unidad: "Hz", fecha_hora: "2024-01-15 09:15:00", calidad_dato: "mala" }
      ],
      eventos_recientes: [
        { 
          tipo_evento: "crítico", 
          descripcion: "Sensor de nivel fuera de rango", 
          estado: "pendiente", 
          fecha_creacion: "2024-01-15 09:20:00" 
        }
      ]
    }
  ];

  const misionesData: MisionData[] = [
    {
      id_mision: 101,
      equipo: "Equipo Médico Móvil",
      estado: "en_progreso",
      suministros: [
        { nombre: "Botiquín de emergencia", tipo: "medicamento", cantidad: 2 },
        { nombre: "Agua potable", tipo: "alimento", cantidad: 50 }
      ],
      timestamp: "2024-01-15 10:00:00"
    }
  ];

  const coordenadasNodos: LatLngTuple[] = [
    [12.155, -86.28], // Nodo 1
    [12.11, -86.22],  // Nodo 2
  ];

  return (
    <div style={{ position: 'relative', height: '100vh', width: '100%' }}>
      <MapContainer 
        center={central} 
        zoom={12} 
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* Central */}
        <Marker position={central} icon={centralIcon}>
          <Popup>
            <div>
              <h4>Central LoRa Principal</h4>
              <p><strong>Ubicación:</strong> Managua</p>
              <p><strong>Estado:</strong> Operativa</p>
            </div>
          </Popup>
        </Marker>
        
        {/* Nodos con datos */}
        {coordenadasNodos.map((coords, i) => (
          <div key={i}>
            <Marker position={coords} icon={nodeIcon}>
              <Popup>
                <NodoPopup nodoData={nodosData[i]} />
              </Popup>
            </Marker>
            
            {/* Rutas a la central */}
            <Routing waypoints={[central, coords]} />
            
            {/* Ruta de misión si aplica */}
            {i === 1 && ( // Solo para el nodo 2 como ejemplo
              <Routing 
                waypoints={[central, coords]} 
                misionData={misionesData[0]}
              />
            )}
          </div>
        ))}
        
        {/* Equipos en movimiento (ejemplo) */}
        <Marker 
          position={[12.14, -86.25]} 
          icon={equipoIcon}
        >
          <Popup>
            <div>
              <h4>Equipo Médico Móvil</h4>
              <p><strong>Misión:</strong> #101</p>
              <p><strong>Estado:</strong> En ruta</p>
              <p><strong>Última actualización:</strong> 10:15 AM</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}