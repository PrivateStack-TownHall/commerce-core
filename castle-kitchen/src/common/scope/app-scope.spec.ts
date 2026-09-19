import { AppType } from '@prisma/client';

import {
  APP_TYPE,
  byOrder,
  byOrderItems,
  byProduct,
  productScope,
} from './app-scope';

describe('app scope', () => {
  it('scopes this backend to its own application type', () => {
    expect(APP_TYPE).toBe(AppType.RESTAURANT);
  });

  it('filters products and categories directly', () => {
    expect(productScope).toEqual({ appType: AppType.RESTAURANT });
  });

  it('filters rows that hang off a product through the product', () => {
    expect(byProduct).toEqual({ product: { appType: AppType.RESTAURANT } });
  });

  it('keeps an order when it contains one of this app products', () => {
    expect(byOrderItems).toEqual({
      items: { some: { product: { appType: AppType.RESTAURANT } } },
    });
  });

  it('reaches payments and histories through their order', () => {
    expect(byOrder).toEqual({ order: byOrderItems });
  });
});
