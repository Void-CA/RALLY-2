import * as L from 'leaflet';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export const nodeIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
  iconSize: [32, 32],
});

export const centralIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/619/619032.png",
  iconSize: [40, 40],
});

export const equipoIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/284/284770.png",
  iconSize: [35, 35],
});