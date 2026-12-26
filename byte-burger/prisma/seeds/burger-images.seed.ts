import { AppType } from '@prisma/client';

// burger-images.seed.ts

export async function seedBurgerImages(prisma: any) {
  const existingImages = await prisma.productImage.count({ where: { product: { appType: AppType.BURGER } } });
  if (existingImages > 0) return;

  const products = await prisma.product.findMany({
    where: { appType: AppType.BURGER },
    orderBy: { id: 'asc' },
  });
  if (!products.length) return;
  const prodIndexMap: Record<number, number> = {"85":0,"86":1,"87":2,"88":3,"89":4,"90":5,"91":6,"92":7,"93":8,"94":9};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;

  await prisma.productImage.createMany({
    data: [
      {
        productId: resolveProductId(85),
        imageUrl:
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(86),
        imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(87),
        imageUrl:
          'https://images.unsplash.com/photo-1571091718767-18b5b1457add',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(88),
        imageUrl:
          'https://images.unsplash.com/photo-1586190848861-99aa4a171e90',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(89),
        imageUrl: 'https://images.unsplash.com/photo-1550317138-10000687a72b',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(90),
        imageUrl:
          'https://images.unsplash.com/photo-1520072959219-c595dc870360',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(91),
        imageUrl:
          'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(92),
        imageUrl:
          'https://images.unsplash.com/photo-1606755962773-d324e0a13086',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(93),
        imageUrl: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(94),
        imageUrl:
          'https://images.unsplash.com/photo-1610614819513-58e34989848b',
        sortOrder: 1,
      },
    ],
  });

  console.log('✅ 10 burger images seeded');
}
