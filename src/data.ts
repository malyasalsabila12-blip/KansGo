export type Category = 'Nasi' | 'Mie/Sup' | 'Camilan' | 'Minuman'
export type Speed = 'cepat' | 'sedang' | 'lama'

export interface Stall {
  id: string
  name: string
  shortName: string
  description: string
  location: string
  position: { x: number; y: number }
  speed: Speed
  estimatedMinutes: number
  payments: ('QRIS' | 'Tunai')[]
  openHour: string
  closeHour: string
  image: string
  mapsUrl: string
  isOpen: boolean
  rating: number
  reviewCount: number
}

export interface MenuItem {
  id: string
  stallId: string
  name: string
  category: Category
  price: number
  estimatedMinutes: number
  signature: boolean
  bestseller: boolean
  portion: string
  image: string
  tags: string[]
}

export const stalls: Stall[] = [
  {
    id: 'nasi-ayam',
    name: 'Nasi Ayam Bu Siti',
    shortName: 'Bu Siti',
    description: 'Nasi ayam rumahan dengan sambal bawang pedas dan pilihan lauk harian.',
    location: 'Barat · Lapak B1',
    position: { x: 22, y: 36 },
    speed: 'cepat',
    estimatedMinutes: 4,
    payments: ['QRIS', 'Tunai'],
    openHour: '07.30',
    closeHour: '16.30',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=82',
    mapsUrl: 'https://maps.google.com/?q=FIB+UI+Canteen+Kansas',
    isOpen: true,
    rating: 4.8,
    reviewCount: 126,
  },
  {
    id: 'bakso-bu-wati',
    name: 'Bakso & Soto Bu Wati',
    shortName: 'Bu Wati',
    description: 'Bakso kuah hangat, soto ayam, dan mie yang direbus pesanan.',
    location: 'Utara · Lapak A2',
    position: { x: 48, y: 18 },
    speed: 'sedang',
    estimatedMinutes: 8,
    payments: ['QRIS', 'Tunai'],
    openHour: '07.00',
    closeHour: '15.30',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=82',
    mapsUrl: 'https://maps.google.com/?q=FIB+UI+Canteen+Kansas',
    isOpen: true,
    rating: 4.7,
    reviewCount: 98,
  },
  {
    id: 'warung-padang',
    name: 'Warung Padang Pusaka',
    shortName: 'Padang',
    description: 'Menu Padang lengkap dengan rendang, ayam pop, dan sayur gulai.',
    location: 'Timur · Lapak C3',
    position: { x: 78, y: 34 },
    speed: 'sedang',
    estimatedMinutes: 7,
    payments: ['QRIS', 'Tunai'],
    openHour: '07.30',
    closeHour: '17.00',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82',
    mapsUrl: 'https://maps.google.com/?q=FIB+UI+Canteen+Kansas',
    isOpen: true,
    rating: 4.9,
    reviewCount: 214,
  },
  {
    id: 'pecel-lele',
    name: 'Pecel Lele Kang Dodi',
    shortName: 'Lele Dodi',
    description: 'Lalapan segar, lele gurih, sambal pedas, dan nasi hangat.',
    location: 'Selatan · Lapak D2',
    position: { x: 72, y: 69 },
    speed: 'lama',
    estimatedMinutes: 13,
    payments: ['Tunai'],
    openHour: '08.00',
    closeHour: '16.00',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=82',
    mapsUrl: 'https://maps.google.com/?q=FIB+UI+Canteen+Kansas',
    isOpen: true,
    rating: 4.6,
    reviewCount: 81,
  },
  {
    id: 'mie-kemangi',
    name: 'Mie Ayam Kemangi',
    shortName: 'Kemangi',
    description: 'Mie ayam dan mie pangsit dengan aroma kemangi khas.',
    location: 'Tengah · Lapak B4',
    position: { x: 48, y: 48 },
    speed: 'cepat',
    estimatedMinutes: 5,
    payments: ['QRIS', 'Tunai'],
    openHour: '07.30',
    closeHour: '16.30',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=900&q=82',
    mapsUrl: 'https://maps.google.com/?q=FIB+UI+Canteen+Kansas',
    isOpen: true,
    rating: 4.7,
    reviewCount: 143,
  },
  {
    id: 'jus-buah',
    name: 'Jus Buah Segar',
    shortName: 'Jus Segar',
    description: 'Jus buah segar, es kelapa muda, dan minuman penyejuk.',
    location: 'Barat · Lapak A4',
    position: { x: 20, y: 68 },
    speed: 'cepat',
    estimatedMinutes: 3,
    payments: ['QRIS', 'Tunai'],
    openHour: '07.00',
    closeHour: '17.00',
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=82',
    mapsUrl: 'https://maps.google.com/?q=FIB+UI+Canteen+Kansas',
    isOpen: true,
    rating: 4.8,
    reviewCount: 172,
  },
]

export const menus: MenuItem[] = [
  { id: 'ayam-geprek', stallId: 'nasi-ayam', name: 'Nasi Ayam Geprek', category: 'Nasi', price: 16000, estimatedMinutes: 4, signature: true, bestseller: true, portion: 'Porsi 1 · Nasi sedang', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=82', tags: ['pedas', 'nasi', 'best seller'] },
  { id: 'ayam-bakar', stallId: 'nasi-ayam', name: 'Nasi Ayam Bakar', category: 'Nasi', price: 18000, estimatedMinutes: 6, signature: false, bestseller: true, portion: 'Porsi 1 · Nasi sedang', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=82', tags: ['nasi', 'manis gurih'] },
  { id: 'nasi-orek', stallId: 'nasi-ayam', name: 'Nasi Orek Tempe', category: 'Nasi', price: 12000, estimatedMinutes: 3, signature: false, bestseller: false, portion: 'Porsi 1 · Hemat', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=82', tags: ['hemat', 'vegetarian'] },
  { id: 'bakso-komplit', stallId: 'bakso-bu-wati', name: 'Bakso Komplit', category: 'Mie/Sup', price: 18000, estimatedMinutes: 8, signature: true, bestseller: true, portion: 'Porsi besar · 6 butir', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=82', tags: ['kuah', 'porsi besar'] },
  { id: 'mie-ayam-bakso', stallId: 'bakso-bu-wati', name: 'Mie Ayam Bakso', category: 'Mie/Sup', price: 15000, estimatedMinutes: 7, signature: false, bestseller: true, portion: 'Porsi 1 · Mie sedang', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=600&q=82', tags: ['mie', 'favorit'] },
  { id: 'soto-ayam', stallId: 'bakso-bu-wati', name: 'Soto Ayam', category: 'Mie/Sup', price: 14000, estimatedMinutes: 9, signature: false, bestseller: false, portion: 'Porsi 1 · Kuah hangat', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=82', tags: ['soto', 'hangat'] },
  { id: 'rendang-nasi', stallId: 'warung-padang', name: 'Nasi Rendang', category: 'Nasi', price: 22000, estimatedMinutes: 7, signature: true, bestseller: true, portion: 'Porsi 1 · 1 potong rendang', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=82', tags: ['signature', 'gurih'] },
  { id: 'ayam-pop', stallId: 'warung-padang', name: 'Nasi Ayam Pop', category: 'Nasi', price: 20000, estimatedMinutes: 6, signature: false, bestseller: true, portion: 'Porsi 1 · 1 potong ayam', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=82', tags: ['populer', 'nasi'] },
  { id: 'sayur-nasi', stallId: 'warung-padang', name: 'Nasi Sayur Gulai', category: 'Nasi', price: 13000, estimatedMinutes: 5, signature: false, bestseller: false, portion: 'Porsi hemat', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=82', tags: ['hemat', 'sayur'] },
  { id: 'lele-goreng', stallId: 'pecel-lele', name: 'Pecel Lele', category: 'Nasi', price: 22000, estimatedMinutes: 13, signature: true, bestseller: true, portion: 'Porsi 1 · 1 ekor lele', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=82', tags: ['lalapan', 'pedas'] },
  { id: 'ayam-lele', stallId: 'pecel-lele', name: 'Paket Ayam Lalapan', category: 'Nasi', price: 25000, estimatedMinutes: 15, signature: false, bestseller: true, portion: 'Porsi 1 · 1 potong ayam', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=82', tags: ['lalapan', 'porsi besar'] },
  { id: 'tahu-tempe', stallId: 'pecel-lele', name: 'Tahu Tempe Lalapan', category: 'Camilan', price: 10000, estimatedMinutes: 8, signature: false, bestseller: false, portion: 'Porsi kecil · 4 potong', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=82', tags: ['hemat', 'vegetarian'] },
  { id: 'mie-ayam-kemangi', stallId: 'mie-kemangi', name: 'Mie Ayam Kemangi', category: 'Mie/Sup', price: 14000, estimatedMinutes: 5, signature: true, bestseller: true, portion: 'Porsi 1 · Dada cincang', image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=82', tags: ['signature', 'mie'] },
  { id: 'pangsit', stallId: 'mie-kemangi', name: 'Mie Pangsit', category: 'Mie/Sup', price: 17000, estimatedMinutes: 7, signature: false, bestseller: true, portion: 'Porsi 1 · 5 lembar pangsit', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=600&q=82', tags: ['mie', 'pangsit'] },
  { id: 'jus-alpukat', stallId: 'jus-buah', name: 'Jus Alpukat', category: 'Minuman', price: 13000, estimatedMinutes: 3, signature: true, bestseller: true, portion: 'Gelas 16 oz', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=600&q=82', tags: ['manis', 'buah'] },
  { id: 'es-jeruk', stallId: 'jus-buah', name: 'Es Jeruk Peras', category: 'Minuman', price: 8000, estimatedMinutes: 2, signature: false, bestseller: true, portion: 'Gelas 16 oz', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=82', tags: ['segar', 'hemat'] },
]
