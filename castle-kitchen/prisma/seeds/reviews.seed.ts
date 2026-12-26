import { AppType } from '@prisma/client';

export async function seedReviews(prisma: any) {
  const products = await prisma.product.findMany({
    where: { appType: AppType.RESTAURANT },
    orderBy: { id: 'asc' },
  });
  const users = await prisma.user.findMany({ orderBy: { id: 'asc' } });
  if (!products.length || !users.length) return;
  const prodIndexMap: Record<number, number> = {"30":0,"31":1,"32":2,"34":3,"35":4,"37":5,"41":6,"45":7,"46":8,"50":9};
  const userIndexMap: Record<number, number> = {"8":0,"9":1};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;
  const resolveUserId = (rawId: number) => users[userIndexMap[rawId] % users.length].id;

  await prisma.review.createMany({
    data: [
      {
        userId: resolveUserId(8),
        productId: resolveProductId(30),
        rating: 5,
        comment: 'Perfectly cooked sirloin steak with excellent flavor.',
      },

      {
        userId: resolveUserId(9),
        productId: resolveProductId(31),
        rating: 5,
        comment: 'The rib eye was tender, juicy, and worth every bite.',
      },

      {
        userId: resolveUserId(8),
        productId: resolveProductId(32),
        rating: 4,
        comment: 'Tenderloin was cooked nicely and very flavorful.',
      },

      {
        userId: resolveUserId(9),
        productId: resolveProductId(34),
        rating: 5,
        comment: 'Wagyu steak was absolutely amazing and melted in my mouth.',
      },

      {
        userId: resolveUserId(8),
        productId: resolveProductId(35),
        rating: 5,
        comment: 'Tomahawk steak was massive and perfect for sharing.',
      },

      {
        userId: resolveUserId(9),
        productId: resolveProductId(37),
        rating: 4,
        comment: 'New York Strip had a great balance of tenderness and flavor.',
      },

      {
        userId: resolveUserId(8),
        productId: resolveProductId(41),
        rating: 5,
        comment: 'Refreshing lemon tea that paired perfectly with the steak.',
      },

      {
        userId: resolveUserId(9),
        productId: resolveProductId(45),
        rating: 5,
        comment: 'Chocolate lava cake was rich, warm, and delicious.',
      },

      {
        userId: resolveUserId(8),
        productId: resolveProductId(46),
        rating: 4,
        comment: 'Cheesecake was creamy and had a smooth texture.',
      },

      {
        userId: resolveUserId(9),
        productId: resolveProductId(50),
        rating: 5,
        comment: 'French fries were crispy on the outside and soft inside.',
      },
    ],
  });

  console.log('✅ 10 reviews seeded');
}
