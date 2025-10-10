export type LatLngTuple = [number, number];

export interface Suministro {
  nombre: string;
  tipo: string;
  cantidad: number;
}

export interface MisionData {
  id_mision: number;
  equipo: string;
  estado: string;
  suministros: Suministro[];
  timestamp: string;
}

export interface SensorData {
  tipo: string;
  estado: string;
  unidad_medida: string;
}

export interface LecturaData {
  tipo: string;
  valor: number;
  unidad: string;
  fecha_hora: string;
  calidad_dato: string;
}

export interface EventoData {
  tipo_evento: string;
  descripcion: string;
  estado: string;
  fecha_creacion: string;
}

export interface NodoData {
  id_nodo: number;
  nombre: string;
  estado: string;
  tipo_energia: string;
  sensores: SensorData[];
  ultimas_lecturas: LecturaData[];
  eventos_recientes: EventoData[];
}

export interface RutaData {
  distancia: string;
  tiempo: string;
  instrucciones: any[];
}