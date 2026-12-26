import { AppType } from '@prisma/client';

export async function seedReviews(prisma: any) {
  const products = await prisma.product.findMany({
    where: { appType: AppType.ECOMMERCE },
    orderBy: { id: 'asc' },
  });
  const users = await prisma.user.findMany({ orderBy: { id: 'asc' } });
  if (!products.length || !users.length) return;
  const prodIndexMap: Record<number, number> = {"55":0,"56":1,"57":2,"58":3,"61":4,"63":5,"67":6,"73":7,"79":8,"83":9};
  const userIndexMap: Record<number, number> = {"11":0,"12":1};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;
  const resolveUserId = (rawId: number) => users[userIndexMap[rawId] % users.length].id;

  await prisma.review.createMany({
    data: [
      {
        userId: resolveUserId(11),
        productId: resolveProductId(55),
        rating: 5,
        comment: 'Excellent performance and very fast transfer speeds.',
      },

      {
        userId: resolveUserId(12),
        productId: resolveProductId(55),
        rating: 4,
        comment: 'Compact design and reliable storage solution.',
      },

      {
        userId: resolveUserId(11),
        productId: resolveProductId(56),
        rating: 5,
        comment: 'Works perfectly with my laptop and monitor setup.',
      },

      {
        userId: resolveUserId(12),
        productId: resolveProductId(57),
        rating: 4,
        comment: 'Clear image quality for meetings and streaming.',
      },

      {
        userId: resolveUserId(11),
        productId: resolveProductId(58),
        rating: 5,
        comment: 'Battery life is impressive and charges quickly.',
      },

      {
        userId: resolveUserId(12),
        productId: resolveProductId(58),
        rating: 4,
        comment: 'Good value for money and solid build quality.',
      },

      {
        userId: resolveUserId(11),
        productId: resolveProductId(61),
        rating: 5,
        comment: 'Amazing keyboard for gaming and daily work.',
      },

      {
        userId: resolveUserId(12),
        productId: resolveProductId(61),
        rating: 5,
        comment: 'RGB lighting looks fantastic and keys feel great.',
      },

      {
        userId: resolveUserId(11),
        productId: resolveProductId(63),
        rating: 4,
        comment: 'Comfortable headset with clear audio quality.',
      },

      {
        userId: resolveUserId(12),
        productId: resolveProductId(67),
        rating: 5,
        comment: 'High quality cable and stable connection.',
      },

      {
        userId: resolveUserId(11),
        productId: resolveProductId(73),
        rating: 5,
        comment: 'Strong WiFi coverage throughout the house.',
      },

      {
        userId: resolveUserId(12),
        productId: resolveProductId(73),
        rating: 4,
        comment: 'Easy setup and reliable network performance.',
      },

      {
        userId: resolveUserId(11),
        productId: resolveProductId(79),
        rating: 5,
        comment: 'Very comfortable chair for long working hours.',
      },

      {
        userId: resolveUserId(12),
        productId: resolveProductId(83),
        rating: 5,
        comment: 'Monitor arm is sturdy and easy to adjust.',
      },

      {
        userId: resolveUserId(11),
        productId: resolveProductId(83),
        rating: 4,
        comment: 'Great desk upgrade and saves a lot of space.',
      },
    ],
  });

  console.log('✅ 15 reviews seeded');
}
