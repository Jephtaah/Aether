import { Feature, SpecItem } from './types';

export const NAV_LINKS = [
  { label: 'Vision', href: '#hero' },
  { label: 'Features', href: '#features' },
  { label: 'Design', href: '#design' },
  { label: 'Tech', href: '#specs' },
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Zero Latency',
    description: 'Neural-link technology enables instant transmission between thought and action.',
    image: 'https://picsum.photos/id/45/800/800'
  },
  {
    id: 'f2',
    title: '16K Retina',
    description: 'Dual micro-OLED panels delivering 16K resolution per eye. Reality has never looked this sharp.',
    image: 'https://picsum.photos/id/26/800/800'
  },
  {
    id: 'f3',
    title: 'Haptic Air',
    description: 'Feel the wind, the impact, and the atmosphere with our patented air-displacement haptics.',
    image: 'https://picsum.photos/id/201/800/800'
  }
];

export const SPECS: SpecItem[] = [
  { label: 'Processor', value: 'Aether X1', detail: '3nm Architecture' },
  { label: 'Display', value: 'Micro-OLED', detail: '16K per eye @ 120Hz' },
  { label: 'Battery', value: '12 Hours', detail: 'Continuous active usage' },
  { label: 'Weight', value: '240g', detail: 'Aerospace titanium frame' },
  { label: 'Connectivity', value: 'Wi-Fi 7E', detail: 'Ultra-low latency stream' },
];