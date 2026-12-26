import { AppType } from '@prisma/client';

// inventory-images.seed.ts

export async function seedInventoryImages(prisma: any) {
  const existingImages = await prisma.productImage.count({ where: { product: { appType: AppType.MART } } });
  if (existingImages > 0) return;

  const products = await prisma.product.findMany({
    where: { appType: AppType.MART },
    orderBy: { id: 'asc' },
  });
  if (!products.length) return;
  const prodIndexMap: Record<number, number> = {"95":0,"96":1,"97":2,"98":3,"99":4,"100":5,"101":6,"102":7,"103":8,"104":9,"105":10,"106":11,"107":12,"108":13,"109":14,"110":15,"111":16,"112":17,"113":18,"114":19,"115":20,"116":21,"117":22,"118":23,"119":24,"120":25,"121":26};
  const resolveProductId = (rawId: number) => products[prodIndexMap[rawId] % products.length].id;

  await prisma.productImage.createMany({
    data: [
      // Product 95 - AI Smart Assistant

      {
        productId: resolveProductId(95),
        imageUrl:
          'https://images.unsplash.com/photo-1677442136019-21780ecad995',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(95),
        imageUrl:
          'https://images.unsplash.com/photo-1675557009875-436f1b8f8c9c',
        sortOrder: 2,
      },

      // Product 96 - AI Translation Earbuds

      {
        productId: resolveProductId(96),
        imageUrl:
          'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(96),
        imageUrl:
          'https://images.unsplash.com/photo-1583394838336-acd977736f90',
        sortOrder: 2,
      },

      // Product 97 - AI Voice Recorder

      {
        productId: resolveProductId(97),
        imageUrl:
          'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(97),
        imageUrl:
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
        sortOrder: 2,
      },

      // Product 98

      {
        productId: resolveProductId(98),
        imageUrl:
          'https://images.unsplash.com/photo-1579586337278-3befd40fd17a',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(98),
        imageUrl: 'https://images.unsplash.com/photo-1544117519-31a4b719223d',
        sortOrder: 2,
      },

      // Product 99

      {
        productId: resolveProductId(99),
        imageUrl:
          'https://images.unsplash.com/photo-1617043786394-f977fa12eddf',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(99),
        imageUrl:
          'https://images.unsplash.com/photo-1623998021450-85c5d5c44558',
        sortOrder: 2,
      },

      // Product 100

      {
        productId: resolveProductId(100),
        imageUrl:
          'https://images.unsplash.com/photo-1510017803434-a899398421b3',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(100),
        imageUrl:
          'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6',
        sortOrder: 2,
      },

      // Product 101

      {
        productId: resolveProductId(101),
        imageUrl:
          'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(101),
        imageUrl:
          'https://images.unsplash.com/photo-1593508512255-86ab42a8e620',
        sortOrder: 2,
      },

      // Product 102

      {
        productId: resolveProductId(102),
        imageUrl:
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(102),
        imageUrl:
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083',
        sortOrder: 2,
      },

      // Product 103

      {
        productId: resolveProductId(103),
        imageUrl:
          'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(103),
        imageUrl:
          'https://images.unsplash.com/photo-1611532736597-de2d4265fba3',
        sortOrder: 2,
      },

      // Product 104

      {
        productId: resolveProductId(104),
        imageUrl:
          'https://images.unsplash.com/photo-1473968512647-3e447244af8f',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(104),
        imageUrl:
          'https://images.unsplash.com/photo-1508614589041-895b88991e3e',
        sortOrder: 2,
      },

      // Product 105

      {
        productId: resolveProductId(105),
        imageUrl:
          'https://images.unsplash.com/photo-1521405924368-64c5b84bec60',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(105),
        imageUrl:
          'https://images.unsplash.com/photo-1473968512647-3e447244af8f',
        sortOrder: 2,
      },

      // Product 106

      {
        productId: resolveProductId(106),
        imageUrl:
          'https://images.unsplash.com/photo-1508614589041-895b88991e3e',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(106),
        imageUrl:
          'https://images.unsplash.com/photo-1521405924368-64c5b84bec60',
        sortOrder: 2,
      },

      // Product 107

      {
        productId: resolveProductId(107),
        imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(107),
        imageUrl:
          'https://images.unsplash.com/photo-1518770660439-4636190af475',
        sortOrder: 2,
      },

      // Product 108

      {
        productId: resolveProductId(108),
        imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(108),
        imageUrl:
          'https://images.unsplash.com/photo-1580894908361-967195033215',
        sortOrder: 2,
      },

      // Product 109

      {
        productId: resolveProductId(109),
        imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(109),
        imageUrl:
          'https://images.unsplash.com/photo-1518770660439-4636190af475',
        sortOrder: 2,
      },

      // Product 110

      {
        productId: resolveProductId(110),
        imageUrl:
          'https://images.unsplash.com/photo-1485827404703-89b55fcc595e',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(110),
        imageUrl:
          'https://images.unsplash.com/photo-1535378917042-10a22c95931a',
        sortOrder: 2,
      },

      // Product 111

      {
        productId: resolveProductId(111),
        imageUrl:
          'https://images.unsplash.com/photo-1581578731548-c64695cc6952',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(111),
        imageUrl:
          'https://images.unsplash.com/photo-1603796846097-bee99e4a601f',
        sortOrder: 2,
      },

      // Product 112

      {
        productId: resolveProductId(112),
        imageUrl:
          'https://images.unsplash.com/photo-1485827404703-89b55fcc595e',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(112),
        imageUrl:
          'https://images.unsplash.com/photo-1535378917042-10a22c95931a',
        sortOrder: 2,
      },

      // Product 113

      {
        productId: resolveProductId(113),
        imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(113),
        imageUrl:
          'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2',
        sortOrder: 2,
      },

      // Product 114

      {
        productId: resolveProductId(114),
        imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(114),
        imageUrl:
          'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2',
        sortOrder: 2,
      },

      // Product 115

      {
        productId: resolveProductId(115),
        imageUrl:
          'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(115),
        imageUrl:
          'https://images.unsplash.com/photo-1496171367470-9ed9a91ea931',
        sortOrder: 2,
      },

      // Product 116

      {
        productId: resolveProductId(116),
        imageUrl:
          'https://images.unsplash.com/photo-1585771724684-38269d6639fd',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(116),
        imageUrl:
          'https://images.unsplash.com/photo-1585771724684-38269d6639fd',
        sortOrder: 2,
      },

      // Product 117

      {
        productId: resolveProductId(117),
        imageUrl:
          'https://images.unsplash.com/photo-1541140532154-b024d705b90a',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(117),
        imageUrl:
          'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae',
        sortOrder: 2,
      },

      // Product 118

      {
        productId: resolveProductId(118),
        imageUrl:
          'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(118),
        imageUrl:
          'https://images.unsplash.com/photo-1541140532154-b024d705b90a',
        sortOrder: 2,
      },

      // Product 119

      {
        productId: resolveProductId(119),
        imageUrl:
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(119),
        imageUrl:
          'https://images.unsplash.com/photo-1522199755839-a2bacb67c546',
        sortOrder: 2,
      },

      // Product 120

      {
        productId: resolveProductId(120),
        imageUrl:
          'https://images.unsplash.com/photo-1587614382346-4ec70e388b28',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(120),
        imageUrl:
          'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
        sortOrder: 2,
      },

      // Product 121

      {
        productId: resolveProductId(121),
        imageUrl:
          'https://images.unsplash.com/photo-1522199755839-a2bacb67c546',
        sortOrder: 1,
      },
      {
        productId: resolveProductId(121),
        imageUrl:
          'https://images.unsplash.com/photo-1496171367470-9ed9a91ea931',
        sortOrder: 2,
      },
    ],
  });

  console.log('✅ 50 inventory images seeded');
}
