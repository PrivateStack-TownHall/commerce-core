import { AppType } from '@prisma/client';

export async function seedReviews(prisma: any) {
  const products = await prisma.product.findMany({
    where: { appType: AppType.COFFEE },
    orderBy: { id: 'asc' },
  });
  const users = await prisma.user.findMany({ orderBy: { id: 'asc' } });
  if (!products.length || !users.length) return;
  const prodIndexMap: Record<number, number> = {"1":0,"6":1,"7":2,"8":3,"11":4,"16":5,"17":6,"18":7,"21":8,"24":9};
  const userIndexMap: Record<number, number> = {"3":0,"4":1,"5":2,"6":3,"7":4};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;
  const resolveUserId = (rawId: number) => users[userIndexMap[rawId] % users.length].id;

  await prisma.review.createMany({
    data: [
      {
        userId: resolveUserId(3),
        productId: resolveProductId(1),
        rating: 5,
        comment: 'Amazing espresso with rich flavor.',
      },

      {
        userId: resolveUserId(4),
        productId: resolveProductId(6),
        rating: 5,
        comment: 'Best cappuccino I have ever tasted.',
      },

      {
        userId: resolveUserId(5),
        productId: resolveProductId(7),
        rating: 4,
        comment: 'Smooth latte with balanced milk and coffee.',
      },

      {
        userId: resolveUserId(6),
        productId: resolveProductId(8),
        rating: 5,
        comment: 'Flat White is absolutely perfect.',
      },

      {
        userId: resolveUserId(7),
        productId: resolveProductId(11),
        rating: 4,
        comment: 'Refreshing cold brew, perfect for summer.',
      },

      {
        userId: resolveUserId(3),
        productId: resolveProductId(16),
        rating: 5,
        comment: 'Kings Brew Signature is my favorite drink.',
      },

      {
        userId: resolveUserId(4),
        productId: resolveProductId(17),
        rating: 4,
        comment: 'Brown Sugar Latte is sweet and delicious.',
      },

      {
        userId: resolveUserId(5),
        productId: resolveProductId(18),
        rating: 5,
        comment: 'Caramel Latte has a wonderful aroma.',
      },

      {
        userId: resolveUserId(6),
        productId: resolveProductId(21),
        rating: 4,
        comment: 'Babycino is great for kids.',
      },

      {
        userId: resolveUserId(7),
        productId: resolveProductId(24),
        rating: 5,
        comment: 'Ethiopia Yirgacheffe has outstanding floral notes.',
      },
    ],
  });

  console.log('✅ 10 reviews seeded');
}
