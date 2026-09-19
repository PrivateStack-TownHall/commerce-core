import { Injectable } from '@nestjs/common';

import {
  APP_TYPE,
  byOrder,
  byOrderItems,
  byProduct,
  productScope,
} from '../../common/scope/app-scope';
import { PrismaService } from '../../prisma/prisma.service';

import { StatsResponseDto } from './dto/stats-response.dto';

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Counts for this application only. The database is shared with the other
   * commerce-core backends, so every query is scoped — see app-scope.ts.
   */
  async getStats(): Promise<StatsResponseDto> {
    const [
      totalProducts,
      activeProducts,
      totalCategories,
      totalImages,
      totalReviews,
      totalOrders,
      totalFavorites,
      totalPayments,
      avgReview,
      latestProduct,
      latestReview,
      latestOrder,
      pendingOrders,
      completedOrders,
      cancelledOrders,
      successPayments,
      failedPayments,
    ] = await Promise.all([
      this.prisma.product.count({
        where: productScope,
      }),

      this.prisma.product.count({
        where: {
          ...productScope,
          isActive: true,
        },
      }),

      this.prisma.category.count({
        where: productScope,
      }),

      this.prisma.productImage.count({
        where: byProduct,
      }),

      this.prisma.review.count({
        where: byProduct,
      }),

      this.prisma.order.count({
        where: byOrderItems,
      }),

      this.prisma.favorite.count({
        where: byProduct,
      }),

      this.prisma.payment.count({
        where: byOrder,
      }),

      this.prisma.review.aggregate({
        where: byProduct,

        _avg: {
          rating: true,
        },
      }),

      this.prisma.product.findFirst({
        where: productScope,

        orderBy: {
          createdAt: 'desc',
        },

        select: {
          createdAt: true,
        },
      }),

      this.prisma.review.findFirst({
        where: byProduct,

        orderBy: {
          createdAt: 'desc',
        },

        select: {
          createdAt: true,
        },
      }),

      this.prisma.order.findFirst({
        where: byOrderItems,

        orderBy: {
          createdAt: 'desc',
        },

        select: {
          createdAt: true,
        },
      }),

      this.prisma.order.count({
        where: {
          ...byOrderItems,
          status: 'PENDING',
        },
      }),

      this.prisma.order.count({
        where: {
          ...byOrderItems,
          status: 'COMPLETED',
        },
      }),

      this.prisma.order.count({
        where: {
          ...byOrderItems,
          status: 'CANCELLED',
        },
      }),

      this.prisma.payment.count({
        where: {
          ...byOrder,
          status: 'SUCCESS',
        },
      }),

      this.prisma.payment.count({
        where: {
          ...byOrder,
          status: 'FAILED',
        },
      }),
    ]);

    return {
      application: {
        name: 'Castle Kitchen',
        type: APP_TYPE,
      },

      products: {
        total: totalProducts,
        active: activeProducts,
        inactive: totalProducts - activeProducts,
      },

      categories: {
        total: totalCategories,
      },

      images: {
        total: totalImages,
      },

      reviews: {
        total: totalReviews,
        averageRating: Number(avgReview._avg.rating ?? 0),
      },

      orders: {
        total: totalOrders,
        pending: pendingOrders,
        completed: completedOrders,
        cancelled: cancelledOrders,
      },

      payments: {
        total: totalPayments,
        success: successPayments,
        failed: failedPayments,
      },

      favorites: {
        total: totalFavorites,
      },

      latest: {
        product: latestProduct?.createdAt ?? null,
        review: latestReview?.createdAt ?? null,
        order: latestOrder?.createdAt ?? null,
      },
    };
  }
}
