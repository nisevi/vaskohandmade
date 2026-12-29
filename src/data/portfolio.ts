import type { ImageMetadata } from 'astro';

import reverbBelton from '../assets/portfolio/reverb-con-modulo-belton.jpg';
import fenderChamp from '../assets/portfolio/amplificador-fender-champ.jpg';
import zendrive from '../assets/portfolio/overdrive-simil-zendrive.jpg';
import superHardOn from '../assets/portfolio/booster-simil-super-hardon.jpg';
import valvular40w from '../assets/portfolio/amplificador-valvular.jpg';
import rehousingSuperchampVertical from '../assets/portfolio/rehousing-fender-superchamp.jpg';
import bigMuff from '../assets/portfolio/fuzz-simil-big-muff-violet-ram.jpg';
import marshall1974x from '../assets/portfolio/amplificador-valvular-simil-marshall-1974x.jpg';
import tripleWreck from '../assets/portfolio/distorsion-high-gain-simil-triple-wreck.jpg';
import rcBooster from '../assets/portfolio/booster-simil-rc-booster.jpg';
import bluesMojo from '../assets/portfolio/amplificador-blues-mojo-7w-valvular.jpg';
import rehousingSuperChamp from '../assets/portfolio/rehousing-fender-super-champ.jpg';

export type Category = 'pedals' | 'amps' | 'rehousing';

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pedals', label: 'Pedals' },
  { id: 'amps', label: 'Amps' },
  { id: 'rehousing', label: 'Rehousing' },
];

export interface Work {
  title: string;
  alt: string;
  category: Category;
  image: ImageMetadata;
}

/** Mismo orden, títulos y textos alternativos que el sitio original. */
export const works: Work[] = [
  { title: 'Reverb con módulo Belton', alt: 'Reverb con modulo Belton', category: 'pedals', image: reverbBelton },
  { title: 'Amplificador basado Fender Champ', alt: 'Amplificador basado Fender Champ', category: 'amps', image: fenderChamp },
  { title: 'Overdrive símil Zendrive', alt: 'Overdrive simil Zendrive', category: 'pedals', image: zendrive },
  { title: 'Booster símil Super HardOn', alt: 'Booster simil Super HardOn', category: 'pedals', image: superHardOn },
  { title: 'Amplificador valvular 40w', alt: 'Amplificador valvular 40w', category: 'amps', image: valvular40w },
  { title: 'Rehousing Fender Superchamp', alt: 'Rehousing Fender Superchamp', category: 'rehousing', image: rehousingSuperchampVertical },
  { title: 'Fuzz símil Big Muff Violet Ram', alt: 'Fuzz simil Big Muff Violet Ram', category: 'pedals', image: bigMuff },
  { title: 'Amplificador valvular símil Marshall 1974x', alt: 'Amplificador valvular simil Marshall 1974x', category: 'amps', image: marshall1974x },
  { title: 'Distorsión High gain símil Triple Wreck', alt: 'Distorsion High gain simil Triple Wreck', category: 'pedals', image: tripleWreck },
  { title: 'Booster símil RC Booster', alt: 'Booster simil RC Booster', category: 'pedals', image: rcBooster },
  { title: 'Amplificador Blues Mojo 7w Valvular', alt: 'Amplificador Blues Mojo 7w Valvular', category: 'amps', image: bluesMojo },
  { title: 'Rehousing Fender Superchamp', alt: 'Rehousing Fender Super Champ', category: 'rehousing', image: rehousingSuperChamp },
];
