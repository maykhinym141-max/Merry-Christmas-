export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  date: string;
  note: string;
  rotation: number;
}

export interface GiftCoupon {
  id: string;
  icon: 'movie' | 'dinner' | 'hugs';
  title: string;
  description: string;
  redeemed: boolean;
  redeemedAt?: string;
}

export interface LetterData {
  salutation: string;
  paragraphs: string[];
  signature: string;
}

export interface SongData {
  title: string;
  artist: string;
  audioUrl: string;
}

export interface GiftContent {
  heroTitle: string;
  heroSubtitle: string;
  song: SongData;
  memories: MemoryPhoto[];
  letter: LetterData;
  coupons: GiftCoupon[];
  footerText: string;
}

export const DEFAULT_GIFT_CONTENT: GiftContent = {
  heroTitle: 'Merry Christmas, My Love',
  heroSubtitle:
    'Every winter feels warmer with you by my side. Here is a little corner of the internet made just for you.',
  song: {
    title: 'Mistletoe',
    artist: 'Justin Bieber',
    audioUrl: '',
  },
  memories: [
    {
      id: 'mem-1',
      src: '/src/assets/images/memory_winter_walk_1798105115187.jpg',
      caption: 'Our Favorite Day',
      date: 'Winter 2026',
      note: 'Walking hand in hand beneath the lights while the snow fell softly all around us.',
      rotation: -2.5,
    },
    {
      id: 'mem-2',
      src: '/src/assets/images/memory_cocoa_laughing_1798105116084.jpg',
      caption: 'Laughing Together',
      date: 'Best Moment',
      note: 'Warm mugs, frosted windows, and hours that flew by without us noticing.',
      rotation: 2,
    },
    {
      id: 'mem-3',
      src: '/src/assets/images/memory_fireplace_evening_1798105117273.jpg',
      caption: 'You & Me',
      date: 'Always & Forever',
      note: 'Nowhere else I would rather be on a quiet winter night than right beside you.',
      rotation: -1.5,
    },
  ],
  letter: {
    salutation: 'My Dearest Love,',
    paragraphs: [
      'Merry Christmas! Thank you for being my favorite person, my safe place, and the reason I smile every single day. Even on the coldest days, your love makes everything feel warm, bright, and magical.',
      'I hope this Christmas brings you as much happiness as you have brought into my life. I cannot wait to make so many more memories with you.',
    ],
    signature: 'Forever yours',
  },
  coupons: [
    {
      id: 'coupon-movie',
      icon: 'movie',
      title: '1x Cozy Movie Night',
      description: 'Your choice of movie, warm blankets, and unlimited snacks.',
      redeemed: false,
    },
    {
      id: 'coupon-dinner',
      icon: 'dinner',
      title: '1x Dinner Date',
      description: 'Dinner at any place you choose—my treat!',
      redeemed: false,
    },
    {
      id: 'coupon-hugs',
      icon: 'hugs',
      title: 'Unlimited Hugs & Kisses',
      description: 'No expiration date. Redeemable whenever you miss me.',
      redeemed: false,
    },
  ],
  footerText: 'Made with love for Christmas 2026',
};

export const STORAGE_KEY = 'merry_christmas_gift_v1';
