import { AppType } from '@prisma/client';

// reviews.seed.ts

export async function seedReviews(prisma: any) {
  const products = await prisma.product.findMany({
    where: { appType: AppType.MART },
    orderBy: { id: 'asc' },
  });
  const users = await prisma.user.findMany({ orderBy: { id: 'asc' } });
  if (!products.length || !users.length) return;
  const prodIndexMap: Record<number, number> = {"95":0,"96":1,"97":2,"98":3,"99":4,"100":5,"101":6,"102":7,"103":8,"104":9,"105":10,"106":11,"107":12,"108":13,"109":14,"110":15,"111":16,"112":17,"113":18,"114":19,"115":20,"116":21,"117":22,"118":23,"119":24,"120":25,"121":26};
  const userIndexMap: Record<number, number> = {"20":0,"21":1,"22":2,"23":3,"24":4};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;
  const resolveUserId = (rawId: number) => users[userIndexMap[rawId] % users.length].id;

  await prisma.review.createMany({
    data: [
      {
        userId: resolveUserId(20),
        productId: resolveProductId(95),
        rating: 5,
        comment: 'AI Smart Assistant exceeded my expectations.',
      },
      {
        userId: resolveUserId(21),
        productId: resolveProductId(95),
        rating: 4,
        comment: 'Useful AI features and easy setup.',
      },

      {
        userId: resolveUserId(22),
        productId: resolveProductId(96),
        rating: 5,
        comment: 'Translation quality is surprisingly accurate.',
      },

      {
        userId: resolveUserId(23),
        productId: resolveProductId(97),
        rating: 4,
        comment: 'Great recorder for meetings and interviews.',
      },
      {
        userId: resolveUserId(24),
        productId: resolveProductId(97),
        rating: 5,
        comment: 'Automatic transcription saves a lot of time.',
      },

      {
        userId: resolveUserId(20),
        productId: resolveProductId(98),
        rating: 5,
        comment: 'Premium smartwatch with excellent battery life.',
      },

      {
        userId: resolveUserId(21),
        productId: resolveProductId(99),
        rating: 4,
        comment: 'Comfortable and lightweight smart ring.',
      },
      {
        userId: resolveUserId(22),
        productId: resolveProductId(99),
        rating: 5,
        comment: 'Sleep tracking works really well.',
      },

      {
        userId: resolveUserId(23),
        productId: resolveProductId(100),
        rating: 4,
        comment: 'Affordable fitness tracker with solid features.',
      },

      {
        userId: resolveUserId(24),
        productId: resolveProductId(101),
        rating: 5,
        comment: 'VR experience feels incredibly immersive.',
      },
      {
        userId: resolveUserId(20),
        productId: resolveProductId(101),
        rating: 4,
        comment: 'Very comfortable for long gaming sessions.',
      },

      {
        userId: resolveUserId(21),
        productId: resolveProductId(102),
        rating: 5,
        comment: 'AR Smart Glasses feel like the future.',
      },

      {
        userId: resolveUserId(22),
        productId: resolveProductId(103),
        rating: 4,
        comment: 'Mixed reality features are impressive.',
      },
      {
        userId: resolveUserId(23),
        productId: resolveProductId(103),
        rating: 5,
        comment: 'Excellent performance and display quality.',
      },

      {
        userId: resolveUserId(24),
        productId: resolveProductId(104),
        rating: 5,
        comment: 'Perfect starter drone with stable controls.',
      },

      {
        userId: resolveUserId(20),
        productId: resolveProductId(105),
        rating: 4,
        comment: 'Long flight time and smooth navigation.',
      },
      {
        userId: resolveUserId(21),
        productId: resolveProductId(105),
        rating: 5,
        comment: 'Great drone for outdoor adventures.',
      },

      {
        userId: resolveUserId(22),
        productId: resolveProductId(106),
        rating: 5,
        comment: 'Professional quality aerial footage.',
      },

      {
        userId: resolveUserId(23),
        productId: resolveProductId(107),
        rating: 4,
        comment: 'Camera quality is crystal clear.',
      },
      {
        userId: resolveUserId(24),
        productId: resolveProductId(107),
        rating: 5,
        comment: 'Easy to install and configure.',
      },

      {
        userId: resolveUserId(20),
        productId: resolveProductId(108),
        rating: 5,
        comment: 'Fingerprint unlock works flawlessly.',
      },

      {
        userId: resolveUserId(21),
        productId: resolveProductId(109),
        rating: 4,
        comment: 'Excellent smart home integration.',
      },
      {
        userId: resolveUserId(22),
        productId: resolveProductId(109),
        rating: 5,
        comment: 'Connects all my devices perfectly.',
      },

      {
        userId: resolveUserId(23),
        productId: resolveProductId(110),
        rating: 5,
        comment: 'Amazing home robot with smart features.',
      },

      {
        userId: resolveUserId(24),
        productId: resolveProductId(111),
        rating: 4,
        comment: 'Keeps my apartment spotless.',
      },
      {
        userId: resolveUserId(20),
        productId: resolveProductId(111),
        rating: 5,
        comment: 'Best robot vacuum I have owned.',
      },

      {
        userId: resolveUserId(21),
        productId: resolveProductId(112),
        rating: 4,
        comment: 'Fun robotic companion for the family.',
      },

      {
        userId: resolveUserId(22),
        productId: resolveProductId(113),
        rating: 5,
        comment: 'Perfect portable display for remote work.',
      },
      {
        userId: resolveUserId(23),
        productId: resolveProductId(113),
        rating: 4,
        comment: 'Lightweight and easy to carry.',
      },

      {
        userId: resolveUserId(24),
        productId: resolveProductId(114),
        rating: 5,
        comment: 'Feels like writing on real paper.',
      },

      {
        userId: resolveUserId(20),
        productId: resolveProductId(115),
        rating: 4,
        comment: 'Pocket projector is surprisingly bright.',
      },
      {
        userId: resolveUserId(21),
        productId: resolveProductId(115),
        rating: 5,
        comment: 'Great for presentations and movies.',
      },

      {
        userId: resolveUserId(22),
        productId: resolveProductId(116),
        rating: 4,
        comment: 'Noticeable improvement in air quality.',
      },

      {
        userId: resolveUserId(23),
        productId: resolveProductId(117),
        rating: 5,
        comment: 'Mechanical keys feel amazing.',
      },

      {
        userId: resolveUserId(24),
        productId: resolveProductId(118),
        rating: 4,
        comment: 'Responsive mouse with great accuracy.',
      },

      {
        userId: resolveUserId(20),
        productId: resolveProductId(119),
        rating: 5,
        comment: 'Excellent webcam for content creation.',
      },

      {
        userId: resolveUserId(21),
        productId: resolveProductId(120),
        rating: 5,
        comment: 'Studio quality audio for streaming.',
      },

      {
        userId: resolveUserId(22),
        productId: resolveProductId(121),
        rating: 4,
        comment: 'Lighting kit is compact and powerful.',
      },
    ],
  });

  console.log('✅ 35 reviews seeded');
}
