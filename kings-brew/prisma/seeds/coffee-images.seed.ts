import { AppType } from '@prisma/client';

export async function seedCoffeeImages(prisma: any) {
  const existingImages = await prisma.productImage.count({ where: { product: { appType: AppType.COFFEE } } });
  if (existingImages > 0) return;

  const products = await prisma.product.findMany({
    where: { appType: AppType.COFFEE },
    orderBy: { id: 'asc' },
  });
  if (!products.length) return;
  const prodIndexMap: Record<number, number> = {"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19,"21":20,"22":21,"23":22,"24":23,"25":24,"26":25,"27":26,"28":27,"29":28};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;

  await prisma.productImage.createMany({
    data: [
      {
        productId: resolveProductId(1),
        imageUrl:
          'https://images.unsplash.com/photo-1510707577719-ae7c14805e0f',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(1),
        imageUrl:
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(2),
        imageUrl:
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(2),
        imageUrl:
          'https://images.unsplash.com/photo-1511920170033-f8396924c348',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(3),
        imageUrl:
          'https://images.unsplash.com/photo-1445116572660-236099ec97a0',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(3),
        imageUrl:
          'https://images.unsplash.com/photo-1509785307050-d4066910ec1e',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(4),
        imageUrl:
          'https://images.unsplash.com/photo-1453614512568-c4024d13c247',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(4),
        imageUrl:
          'https://images.unsplash.com/photo-1497935586351-b67a49e012bf',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(5),
        imageUrl:
          'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(5),
        imageUrl:
          'https://images.unsplash.com/photo-1498804103079-a6351b050096',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(6),
        imageUrl:
          'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(6),
        imageUrl:
          'https://images.unsplash.com/photo-1512568400610-62da28bc8a13',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(7),
        imageUrl:
          'https://images.unsplash.com/photo-1485808191679-5f86510681a2',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(7),
        imageUrl:
          'https://images.unsplash.com/photo-1494314671902-399b18174975',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(8),
        imageUrl:
          'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(8),
        imageUrl:
          'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(9),
        imageUrl:
          'https://images.unsplash.com/photo-1517705008128-361805f42e86',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(9),
        imageUrl:
          'https://images.unsplash.com/photo-1521302080371-df0e5f31d8f6',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(10),
        imageUrl: 'https://images.unsplash.com/photo-1522992319-0365e5f11656',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(10),
        imageUrl:
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(11),
        imageUrl:
          'https://images.unsplash.com/photo-1447933601403-0c6688de566e',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(11),
        imageUrl:
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(12),
        imageUrl:
          'https://images.unsplash.com/photo-1459755486867-b55449bb39ff',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(12),
        imageUrl:
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(13),
        imageUrl:
          'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(13),
        imageUrl:
          'https://images.unsplash.com/photo-1511920170033-f8396924c348',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(14),
        imageUrl:
          'https://images.unsplash.com/photo-1442512595331-e89e73853f31',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(14),
        imageUrl:
          'https://images.unsplash.com/photo-1509785307050-d4066910ec1e',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(15),
        imageUrl:
          'https://images.unsplash.com/photo-1507133750040-4a8f57021571',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(15),
        imageUrl:
          'https://images.unsplash.com/photo-1497935586351-b67a49e012bf',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(16),
        imageUrl:
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(16),
        imageUrl:
          'https://images.unsplash.com/photo-1517705008128-361805f42e86',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(17),
        imageUrl:
          'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(17),
        imageUrl: 'https://images.unsplash.com/photo-1522992319-0365e5f11656',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(18),
        imageUrl:
          'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(18),
        imageUrl:
          'https://images.unsplash.com/photo-1453614512568-c4024d13c247',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(19),
        imageUrl:
          'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(19),
        imageUrl:
          'https://images.unsplash.com/photo-1494314671902-399b18174975',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(20),
        imageUrl:
          'https://images.unsplash.com/photo-1498804103079-a6351b050096',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(20),
        imageUrl:
          'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(21),
        imageUrl:
          'https://images.unsplash.com/photo-1521302080371-df0e5f31d8f6',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(21),
        imageUrl:
          'https://images.unsplash.com/photo-1512568400610-62da28bc8a13',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(22),
        imageUrl:
          'https://images.unsplash.com/photo-1511920170033-f8396924c348',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(22),
        imageUrl:
          'https://images.unsplash.com/photo-1485808191679-5f86510681a2',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(23),
        imageUrl:
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(23),
        imageUrl:
          'https://images.unsplash.com/photo-1517705008128-361805f42e86',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(24),
        imageUrl:
          'https://images.unsplash.com/photo-1459755486867-b55449bb39ff',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(24),
        imageUrl:
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(25),
        imageUrl:
          'https://images.unsplash.com/photo-1447933601403-0c6688de566e',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(25),
        imageUrl:
          'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(26),
        imageUrl:
          'https://images.unsplash.com/photo-1507133750040-4a8f57021571',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(26),
        imageUrl:
          'https://images.unsplash.com/photo-1453614512568-c4024d13c247',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(27),
        imageUrl:
          'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(27),
        imageUrl:
          'https://images.unsplash.com/photo-1494314671902-399b18174975',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(28),
        imageUrl: 'https://images.unsplash.com/photo-1522992319-0365e5f11656',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(28),
        imageUrl:
          'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e',
        sortOrder: 2,
      },

      {
        productId: resolveProductId(29),
        imageUrl:
          'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(29),
        imageUrl:
          'https://images.unsplash.com/photo-1498804103079-a6351b050096',
        sortOrder: 2,
      },
    ],
  });

  console.log('✅ 58 coffee images seeded');
}
