// Shared vehicle image + capacity lookup, copied verbatim from the city-route
// template so the server-rendered fare chart (CityRouteFareChart) reads the
// same data the client vehicle grid does. Page-speed Part B. If these ever
// change, change RouteClientContent's copy too (used by the vehicle grid).
import { Car, Users, Bus } from '@/components/ui/icons';

export const vehicleImageMap = {
  'Sedan': '/images/car/swift_dzire.jpg',
  'SUV Ertiga': '/images/car/ertiga.jpg',
  'SUV Innova': '/images/car/innova_crysta.jpg',
  '12 Seater Tempo': '/images/tempo/12_seater.jpg',
  '16 Seater Tempo': '/images/tempo/16_seater.jpg',
  '17 Seater Tempo': '/images/tempo/17_seater.jpg',
  '20 Seater Tempo': '/images/tempo/20_seater.jpg',
  '26 Seater Maharaja': '/images/tempo/26_seater.jpg',
  'Tempo Traveller': '/images/tempo/17_seater.jpg',
  '22 Seater Mini Bus': '/images/bus/22_SEATER_BUS.jpg',
  '25 Seater Mini Bus': '/images/bus/25_SEATER_BUS.jpg',
  '27 Seater Coach': '/images/bus/27_SEATER_BUS.jpg',
  '35 Seater Coach': '/images/bus/35_SEATER_BUS.jpg',
  '41 Seater Bus': '/images/bus/41_SEATER_BUS.jpg',
  '45 Seater Luxury Bus': '/images/bus/45_SEATER_BUS.jpg',
  '52 Seater Bus': '/images/bus/49_SEATER_BUS.jpg',
  '56 Seater Volvo Bus': '/images/bus/56_SEATER_BUS.jpg'
};

export const vehicleCapacityMap = {
  'Sedan': { seats: '4', bags: '2', icon: Car, type: 'car' },
  'SUV Ertiga': { seats: '6', bags: '3', icon: Car, type: 'car' },
  'SUV Innova': { seats: '7', bags: '4', icon: Car, type: 'car' },
  '12 Seater Tempo': { seats: '12', bags: '12', icon: Users, type: 'tempo' },
  '16 Seater Tempo': { seats: '16', bags: '16', icon: Users, type: 'tempo' },
  '17 Seater Tempo': { seats: '17', bags: '17', icon: Users, type: 'tempo' },
  '20 Seater Tempo': { seats: '20', bags: '20', icon: Users, type: 'tempo' },
  '26 Seater Maharaja': { seats: '26', bags: '26', icon: Users, type: 'tempo' },
  'Tempo Traveller': { seats: '17', bags: '17', icon: Users, type: 'tempo' },
  '22 Seater Mini Bus': { seats: '22', bags: '22', icon: Bus, type: 'bus' },
  '25 Seater Mini Bus': { seats: '25', bags: '25', icon: Bus, type: 'bus' },
  '27 Seater Coach': { seats: '27', bags: '27', icon: Bus, type: 'bus' },
  '35 Seater Coach': { seats: '35', bags: '35', icon: Bus, type: 'bus' },
  '41 Seater Bus': { seats: '41', bags: '41', icon: Bus, type: 'bus' },
  '45 Seater Luxury Bus': { seats: '45', bags: '45', icon: Bus, type: 'bus' },
  '52 Seater Bus': { seats: '52', bags: '52', icon: Bus, type: 'bus' },
  '56 Seater Volvo Bus': { seats: '56', bags: '56', icon: Bus, type: 'bus' }
};

export function getFareVehicleImage(name) {
  if (vehicleImageMap[name]) return vehicleImageMap[name];
  const n = String(name || '').toLowerCase();
  const seatMatch = n.match(/(\d+)\s*seater/);
  if (seatMatch && ['12', '16', '17', '20', '26'].includes(seatMatch[1]) && !n.includes('bus') && !n.includes('coach')) {
    return `/images/tempo/${seatMatch[1]}_seater.jpg`;
  }
  if (n.includes('ertiga')) return '/images/car/ertiga.jpg';
  if (n.includes('innova') || n.includes('suv')) return '/images/car/innova_crysta.jpg';
  if (n.includes('bus') || n.includes('coach')) return '/images/bus/45_SEATER_BUS.jpg';
  if (n.includes('tempo') || n.includes('maharaja') || n.includes('traveller')) return '/images/tempo/17_seater.jpg';
  return '/images/car/swift_dzire.jpg';
}
