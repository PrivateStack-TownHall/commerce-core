import { Injectable } from '@nestjs/common';

import { byOrderItems } from '../../../common/scope/app-scope';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicOrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.order.findMany({
      where: byOrderItems,

      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },

        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                price: true,
              },
            },
          },
        },

        payments: true,

        histories: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },

      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      data,
    };
  }

  async findOne(id: number) {
    const data = await this.prisma.order.findFirst({
      where: {
        id,
        ...byOrderItems,
      },

      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },

        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                price: true,
              },
            },
          },
        },

        payments: true,

        histories: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    return {
      data,
    };
  }
}
