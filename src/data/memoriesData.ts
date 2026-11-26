import { MemoryPhoto, TimelineMoment } from '../types';

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 1,
    imageUrl: '/images/memories/memory1.svg',
    caption: 'Our First Beautiful Memory',
    date: 'Spring Sunshine',
    rotation: -2.5,
    tapeStyle: 'bg-rose-200/80 -rotate-2',
  },
  {
    id: 2,
    imageUrl: '/images/memories/memory2.svg',
    caption: 'That Special Smile',
    date: 'Golden Hour',
    rotation: 1.8,
    tapeStyle: 'bg-purple-200/80 rotate-3',
  },
  {
    id: 3,
    imageUrl: '/images/memories/memory3.svg',
    caption: 'Happiest Moments Together',
    date: 'Under The Sky',
    rotation: -1.5,
    tapeStyle: 'bg-amber-200/80 -rotate-1',
  },
  {
    id: 4,
    imageUrl: '/images/memories/memory4.svg',
    caption: 'Little Things, Big Memories',
    date: 'Walks & Talks',
    rotation: 2.2,
    tapeStyle: 'bg-pink-200/80 rotate-2',
  },
  {
    id: 5,
    imageUrl: '/images/memories/memory5.svg',
    caption: 'My Favourite Person',
    date: 'Pure Warmth',
    rotation: -2.0,
    tapeStyle: 'bg-lavender-200/80 -rotate-3',
  },
  {
    id: 6,
    imageUrl: '/images/memories/memory6.svg',
    caption: 'Forever Worth Remembering',
    date: 'Twilight Glow',
    rotation: 1.5,
    tapeStyle: 'bg-rose-200/80 rotate-1',
  },
];

export const TIMELINE_MOMENTS: TimelineMoment[] = [
  {
    id: 1,
    title: 'The Day We First Met ❤️',
    date: 'College Department Gate',
    description:
      'I still remember the day I first saw you at the Collage Department gate. I never knew that one little glance would turn into such a beautiful memory. Maybe it was just an ordinary day for you, but for me, it was the beginning of something special. ❤️',
    tag: 'First Glance 🌸',
  },
  {
    id: 2,
    title: 'Our First Special Moment ❤️',
    date: 'Station Dropping Memory',
    description:
      'I still remember the day I came to drop you at the station. You held my hand by mistake for the first time, but that little accidental moment became a special memory for me. ❤️',
    tag: 'Accidental Touch 🚉',
  },
  {
    id: 3,
    title: 'A Day Full of Laughter ❤️',
    date: 'Endless Joy & Smiles',
    description:
      'Every moment with you is full of happiness and laughter. You always make me smile, even on my worst days. Being with you makes every ordinary moment feel special. I just love the way we laugh together. ❤️',
    tag: 'Pure Happiness 😂',
  },
];
