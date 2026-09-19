import { AppType } from '@prisma/client';

/**
 * This backend shares one database with the other commerce-core applications.
 * Rows are separated by Product.appType, so every query must be scoped —
 * otherwise Castle Kitchen reports (and returns) another application's data.
 *
 * Only Category and Product carry appType. Everything else is reached
 * through its product, which is what the helpers below express.
 */
export const APP_TYPE = AppType.RESTAURANT;

/** Category, Product. */
export const productScope = { appType: APP_TYPE };

/** ProductImage, Review, Favorite, CartItem — anything with a productId. */
export const byProduct = { product: productScope };

/** Order — an order belongs here when it contains one of this app's products. */
export const byOrderItems = {
  items: {
    some: {
      product: productScope,
    },
  },
};

/** Payment, OrderStatusHistory — reached through their order. */
export const byOrder = { order: byOrderItems };

/** OrderItem. */
export const byOrderItemProduct = byProduct;
