import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateProductImageDto } from './dto/create-product-image.dto';
import { UpdateProductImageDto } from './dto/update-product-image.dto';
import { AppType } from '@prisma/client';

@Injectable()
export class ProductImagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateProductImageDto) {
    await this.ensureProductExists(dto.productId);

    const image = await this.prisma.productImage.create({
      data: {
        productId: dto.productId,
        imageUrl: dto.imageUrl,
        sortOrder: dto.sortOrder ?? 0,
      },

      include: {
        product: true,
      },
    });

    return {
      message: 'Catalog image created successfully',

      data: image,
    };
  }

  async findAll() {
    return {
      data: await this.prisma.productImage.findMany({
        where: {
          product: {
            appType: AppType.ECOMMERCE,
          },
        },
        include: {
          product: true,
        },

        orderBy: {
          sortOrder: 'asc',
        },
      }),
    };
  }

  async findOne(id: number) {
    const image = await this.prisma.productImage.findFirst({
      where: {
        id,

        product: {
          appType: AppType.ECOMMERCE,
        },
      },

      include: {
        product: true,
      },
    });

    if (!image) {
      throw new NotFoundException('Catalog image not found');
    }

    return {
      data: image,
    };
  }

  async update(id: number, dto: UpdateProductImageDto) {
    await this.findOne(id);

    // Some applications don't expose productId on the update DTO; when they
    // do, moving an image to another product is validated the same way.
    const nextProductId = (dto as { productId?: number }).productId;

    if (nextProductId) {
      await this.ensureProductExists(nextProductId);
    }

    const image = await this.prisma.productImage.update({
      where: {
        id,
      },

      data: dto,

      include: {
        product: true,
      },
    });

    return {
      message: 'Catalog image updated successfully',

      data: image,
    };
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.productImage.delete({
      where: {
        id,
      },
    });

    return {
      message: 'Catalog image deleted successfully',
    };
  }

  /**
   * The database is shared with the other commerce-core applications, so a
   * productId that exists may still belong to another one. Both cases answer
   * 404 instead of failing on a foreign key.
   */
  private async ensureProductExists(productId: number) {
    const product = await this.prisma.product.findFirst({
      where: {
        id: productId,
        appType: AppType.ECOMMERCE,
      },
    });

    if (!product) {
      throw new NotFoundException('Catalog item not found');
    }
  }
}
