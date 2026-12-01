import architecture from '@/assets/architecture.asset.json';
import restaurant from '@/assets/restaurant.asset.json';
import barber from '@/assets/barbershop.asset.json';
export const demoImages = { architecture: architecture.url, restaurant: restaurant.url, barber: barber.url };
export const demoProjects = [
  { key: 'restaurant', name: 'Savorê', category: 'Gastronomia', segment: 'Gastronomia', number: '01', path: '/demo/gastronomia', description: 'Uma experiência que começa antes da primeira garfada. Gastronomia, atmosfera e personalidade em cada detalhe.', tag: 'Restaurante contemporâneo' },
  { key: 'barber', name: 'Distrito', category: 'Beleza & estilo', segment: 'Beleza e estética', number: '02', path: '/demo/barbearia', description: 'Presença marcante para quem tem estilo próprio. Um encontro entre tradição, cuidado e uma identidade contemporânea.', tag: 'Barbearia autoral' },
  { key: 'architecture', name: 'Átrio', category: 'Arquitetura & interiores', segment: 'Arquitetura e design', number: '03', path: '/demo/arquitetura', description: 'Espaço para o essencial. Uma composição editorial em que cada projeto tem a liberdade de contar sua história.', tag: 'Arquitetura e interiores' },
] as const;
export type DemoKind = 'restaurant' | 'barber' | 'architecture';
