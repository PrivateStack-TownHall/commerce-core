import { AppType } from '@prisma/client';

// reviews.seed.ts

export async function seedReviews(prisma: any) {
  const products = await prisma.product.findMany({
    where: { appType: AppType.BURGER },
    orderBy: { id: 'asc' },
  });
  const users = await prisma.user.findMany({ orderBy: { id: 'asc' } });
  if (!products.length || !users.length) return;
  const prodIndexMap: Record<number, number> = {"85":0,"86":1,"87":2,"88":3,"89":4,"90":5,"91":6,"92":7,"93":8,"94":9};
  const userIndexMap: Record<number, number> = {"13":0,"14":1,"15":2,"16":3,"17":4};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;
  const resolveUserId = (rawId: number) => users[userIndexMap[rawId] % users.length].id;

  await prisma.review.createMany({
    data: [
      { userId: resolveUserId(13), productId: resolveProductId(85), rating: 5, comment: 'Excellent burger.' },
      { userId: resolveUserId(14), productId: resolveProductId(85), rating: 4, comment: 'Very tasty.' },
      { userId: resolveUserId(15), productId: resolveProductId(85), rating: 5, comment: 'Perfect beef patty.' },

      { userId: resolveUserId(13), productId: resolveProductId(86), rating: 5, comment: 'Huge and satisfying.' },
      {
        userId: resolveUserId(16),
        productId: resolveProductId(86),
        rating: 4,
        comment: 'Double patty is amazing.',
      },

      { userId: resolveUserId(14), productId: resolveProductId(87), rating: 5, comment: 'Best chicken burger.' },
      { userId: resolveUserId(15), productId: resolveProductId(87), rating: 4, comment: 'Crispy and juicy.' },
      { userId: resolveUserId(17), productId: resolveProductId(87), rating: 5, comment: 'Loved every bite.' },

      { userId: resolveUserId(13), productId: resolveProductId(88), rating: 4, comment: 'Nice spicy kick.' },
      { userId: resolveUserId(16), productId: resolveProductId(88), rating: 5, comment: 'Great flavor.' },

      { userId: resolveUserId(14), productId: resolveProductId(89), rating: 5, comment: 'Cheese overload.' },
      { userId: resolveUserId(15), productId: resolveProductId(89), rating: 4, comment: 'Very cheesy.' },
      { userId: resolveUserId(17), productId: resolveProductId(89), rating: 5, comment: 'Amazing texture.' },

      { userId: resolveUserId(13), productId: resolveProductId(90), rating: 5, comment: 'Worth every penny.' },
      { userId: resolveUserId(16), productId: resolveProductId(90), rating: 4, comment: 'Rich cheese flavor.' },

      {
        userId: resolveUserId(14),
        productId: resolveProductId(91),
        rating: 5,
        comment: 'BBQ sauce is fantastic.',
      },
      { userId: resolveUserId(15), productId: resolveProductId(91), rating: 4, comment: 'Great bacon.' },
      { userId: resolveUserId(17), productId: resolveProductId(91), rating: 5, comment: 'Highly recommended.' },

      { userId: resolveUserId(13), productId: resolveProductId(92), rating: 4, comment: 'Good smoky flavor.' },
      { userId: resolveUserId(16), productId: resolveProductId(92), rating: 5, comment: 'Loved it.' },

      { userId: resolveUserId(14), productId: resolveProductId(93), rating: 5, comment: 'Signature indeed.' },
      { userId: resolveUserId(15), productId: resolveProductId(93), rating: 5, comment: 'My favorite burger.' },
      { userId: resolveUserId(17), productId: resolveProductId(93), rating: 4, comment: 'Excellent quality.' },

      { userId: resolveUserId(13), productId: resolveProductId(94), rating: 5, comment: 'Massive burger.' },
      { userId: resolveUserId(16), productId: resolveProductId(94), rating: 5, comment: 'Best value.' },
    ],
  });

  console.log('✅ 25 reviews seeded');
}
