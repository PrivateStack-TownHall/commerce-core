import { PrismaClient } from '@prisma/client';

import { seedUsers } from './seeds/users.seed';
import { seedCategories } from './seeds/categories.seed';
import { seedInventory } from './seeds/inventory.seed';
import { seedInventoryImages } from './seeds/inventory-images.seed';
import { seedReviews } from './seeds/reviews.seed';
import { seedSampleOrderActivity } from './seeds/orders.seed';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Start Seeding...');

  await seedUsers(prisma);

  await seedCategories(prisma);

  await seedInventory(prisma);

  await seedInventoryImages(prisma);

  await seedReviews(prisma);

  await seedSampleOrderActivity(prisma);

  console.log('✅ Seeding Completed');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);

    await prisma.$disconnect();

    process.exit(1);
  });
