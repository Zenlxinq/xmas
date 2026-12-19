/**
 * 🎁 CHRISTMAS SURPRISE — THREE INTERACTIVE GIFT BOXES
 * Edit each gift's title, colors, message, image, or voucher below!
 */

import snowGlobeImg from '../assets/memory-snow-globe.jpg';

export const SURPRISE_GIFTS = [
  {
    id: 'gift-1',
    number: '01',
    label: 'Gift One',
    tagline: 'A sweet little note',
    type: 'message',
    boxColor: '#F4C6D8',
    boxShade: '#E9A3BC',
    ribbonColor: '#D98591',
    title: 'A Jar Full of Sweet Reasons',
    emoji: '💌',
    message:
      'Thank you for being my safe place, my favorite laugh, and the softest part of every day. You make the world brighter just by being in it—like warm twinkling lights on a snowy pink evening.',
    highlight: 'You are my favorite notification, my favorite smile, and my favorite hello. ♡',
  },
  {
    id: 'gift-2',
    number: '02',
    label: 'Gift Two',
    tagline: 'A special photograph',
    type: 'photo',
    boxColor: '#FFF0E2',
    boxShade: '#F2DAC4',
    ribbonColor: '#E9A3BC',
    title: 'My Favorite Kind of Winter',
    emoji: '📸',
    image: snowGlobeImg,
    caption: 'A tiny pink snow-globe world where it is always cozy with you.',
    message:
      'Swap this illustration with your favorite photo together in src/data/gifts.js whenever you want to tuck a real memory inside this keepsake box!',
  },
  {
    id: 'gift-3',
    number: '03',
    label: 'Gift Three',
    tagline: 'The biggest surprise',
    type: 'big-surprise',
    boxColor: '#E9A3BC',
    boxShade: '#D98591',
    ribbonColor: '#FFF0E2',
    title: 'Golden Christmas Date Voucher',
    emoji: '🎟️',
    couponCode: 'PINK-XMAS-2026',
    couponTitle: 'One Magical Christmas Date Night',
    couponPerks: [
      'Hot cocoa & sweet treats of your choice',
      'A cozy evening walk under the Christmas lights',
      'Unlimited warm hugs & hand-holding',
      'No expiration date — redeemable anytime ♡',
    ],
    message:
      'Consider this your official golden ticket to a cozy, spoiled, unforgettable Christmas date planned entirely around your favorite things.',
  },
];
