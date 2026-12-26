import { AppType, OrderStatus, PaymentMethod, PaymentStatus } from '@prisma/client';

export async function seedSampleOrderActivity(prisma: any) {
  const existingOrders = await prisma.order.count({
    where: { items: { some: { product: { appType: AppType.RESTAURANT } } } },
  });
  if (existingOrders > 0) return;

  const user =
    (await prisma.user.findFirst({ where: { role: 'CUSTOMER' }, orderBy: { id: 'asc' } })) ??
    (await prisma.user.findFirst({ orderBy: { id: 'asc' } }));
  const product = await prisma.product.findFirst({
    where: { appType: AppType.RESTAURANT },
    orderBy: { id: 'asc' },
  });

  if (!user || !product) return;

  const unitPrice = Number(product.price);
  const quantity = 2;
  const totalAmount = unitPrice * quantity;

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      orderNumber: 'CK-SEED-0001',
      totalAmount,
      status: OrderStatus.PAID,
      items: {
        create: {
          productId: product.id,
          productName: product.name,
          price: unitPrice,
          quantity,
          subtotal: totalAmount,
        },
      },
      payments: {
        create: {
          amount: totalAmount,
          method: PaymentMethod.EWALLET,
          status: PaymentStatus.SUCCESS,
          paidAt: new Date(),
        },
      },
      histories: {
        create: [
          { status: OrderStatus.PENDING, notes: 'Order created' },
          { status: OrderStatus.PAID, notes: 'Payment successful' },
        ],
      },
    },
  });

  await prisma.favorite.upsert({
    where: { userId_productId: { userId: user.id, productId: product.id } },
    update: {},
    create: { userId: user.id, productId: product.id },
  });

  await prisma.cartItem.upsert({
    where: { userId_productId: { userId: user.id, productId: product.id } },
    update: {},
    create: { userId: user.id, productId: product.id, quantity: 1 },
  });

  console.log(`✅ Sample order (${order.orderNumber}), payment, favorite & cart seeded`);
}
