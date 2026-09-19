import { Injectable } from '@nestjs/common';

import { byProduct } from '../../../common/scope/app-scope';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicCartService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.cartItem.findMany({
      where: byProduct,

      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },

        product: {
          select: {
            id: true,
            name: true,
            description: true,
            price: true,
            stock: true,
            isActive: true,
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
    const data = await this.prisma.cartItem.findFirst({
      where: {
        id,
        ...byProduct,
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

        product: {
          select: {
            id: true,
            name: true,
            description: true,
            price: true,
            stock: true,
            isActive: true,
          },
        },
      },
    });

    return {
      data,
    };
  }
}
