/**
 * 📸 OUR MEMORIES — POLAROID SCRAPBOOK
 * To use your own photos, drop them into `src/assets/` and replace the imports below!
 */

import firstCoffeeImg from '../assets/memory-first-coffee.jpg';
import treeDecoratingImg from '../assets/memory-tree-decorating.jpg';
import giftWrappingImg from '../assets/memory-gift-wrapping.jpg';
import snowGlobeImg from '../assets/memory-snow-globe.jpg';

export const MEMORY_CATEGORIES = [
  'All',
  'Our First Moment',
  'My Favorite Memories',
  'Little Things I Love',
  'Moments I Never Forget',
];

export const MEMORIES = [
  {
    id: 'mem-1',
    title: 'Warm Cocoa & Shy Smiles',
    category: 'Our First Moment',
    date: 'First Winter Together',
    image: firstCoffeeImg,
    caption: 'Two hot cocoas, frosted windows, and the moment I knew I wanted every winter with you.',
    note: 'I still remember how you laughed when a tiny marshmallow tried to escape your mug. That single afternoon felt like magic.',
    rotation: -2.6,
    sticker: '☕',
    tapeColor: 'pink',
  },
  {
    id: 'mem-2',
    title: 'Ribbons, Tape & Little Secrets',
    category: 'My Favorite Memories',
    date: 'Midnight Wrapping',
    image: giftWrappingImg,
    caption: 'Trying so hard to wrap neatly so your gifts would look half as pretty as you.',
    note: 'Half the tape ended up on my fingers, and every single bow took three tries—completely worth it for your smile.',
    rotation: 2.1,
    sticker: '🎁',
    tapeColor: 'cream',
  },
  {
    id: 'mem-3',
    title: 'A Tiny World Just for Us',
    category: 'Little Things I Love',
    date: 'Snowy Twilight',
    image: snowGlobeImg,
    caption: 'If I could keep one feeling inside a snow globe forever, it would be us right here.',
    note: 'Shaking away the noise of the world and watching only gentle sparkles settle softly around us.',
    rotation: -1.8,
    sticker: '❄️',
    tapeColor: 'rose',
  },
  {
    id: 'mem-4',
    title: 'Our Pink Christmas Tree',
    category: 'Moments I Never Forget',
    date: 'Decorating Day',
    image: treeDecoratingImg,
    caption: 'Hanging tiny hearts and satin bows while singing off-key to Christmas classics.',
    note: 'Every ornament on this tree reminds me of a memory we made—and the star on top reminds me of you.',
    rotation: 2.5,
    sticker: '🎀',
    tapeColor: 'pink',
  },
];
