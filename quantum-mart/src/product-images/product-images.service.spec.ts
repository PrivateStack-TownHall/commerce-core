import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';

import { ProductImagesService } from './product-images.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ProductImagesService', () => {
  let service: ProductImagesService;
  let prisma: {
    product: { findFirst: jest.Mock };
    productImage: {
      create: jest.Mock;
      findMany: jest.Mock;
      findFirst: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      product: { findFirst: jest.fn().mockResolvedValue({ id: 1 }) },
      productImage: {
        create: jest.fn(),
        findMany: jest.fn(),
        findFirst: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductImagesService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<ProductImagesService>(ProductImagesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('creates an image, defaults sortOrder to 0, returns { message, data }', async () => {
      const image = { id: 149, productId: 95, imageUrl: 'url', sortOrder: 0 };
      prisma.productImage.create.mockResolvedValue(image);

      const result = await service.create({
        productId: 95,
        imageUrl: 'url',
      } as any);

      expect(prisma.productImage.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: { productId: 95, imageUrl: 'url', sortOrder: 0 },
        }),
      );
      expect(result).toEqual({
        message: 'Inventory image created successfully',
        data: image,
      });
    });
  });

  describe('findAll', () => {
    it('returns { data } ordered by sortOrder', async () => {
      const images = [{ id: 149, sortOrder: 1 }];
      prisma.productImage.findMany.mockResolvedValue(images);

      const result = await service.findAll();

      expect(result).toEqual({ data: images });
    });
  });

  describe('findOne', () => {
    it('returns { data } for an existing image', async () => {
      const image = { id: 149 };
      prisma.productImage.findFirst.mockResolvedValue(image);

      const result = await service.findOne(149);

      expect(result).toEqual({ data: image });
    });

    it('throws NotFoundException when image does not exist', async () => {
      prisma.productImage.findFirst.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('updates and returns { message, data }', async () => {
      prisma.productImage.findFirst.mockResolvedValue({ id: 149 });
      const updated = { id: 149, sortOrder: 2 };
      prisma.productImage.update.mockResolvedValue(updated);

      const result = await service.update(149, { sortOrder: 2 } as any);

      expect(result).toEqual({
        message: 'Inventory image updated successfully',
        data: updated,
      });
    });

    it('throws NotFoundException before updating when image is missing', async () => {
      prisma.productImage.findFirst.mockResolvedValue(null);

      await expect(service.update(999, {} as any)).rejects.toThrow(
        NotFoundException,
      );
      expect(prisma.productImage.update).not.toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('deletes and returns only { message }', async () => {
      prisma.productImage.findFirst.mockResolvedValue({ id: 149 });
      prisma.productImage.delete.mockResolvedValue({ id: 149 });

      const result = await service.remove(149);

      expect(result).toEqual({
        message: 'Inventory image deleted successfully',
      });
    });

    it('throws NotFoundException before deleting when image is missing', async () => {
      prisma.productImage.findFirst.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
      expect(prisma.productImage.delete).not.toHaveBeenCalled();
    });
  });

  describe('application scope', () => {
    it('rejects a product that belongs to another application', async () => {
      // The database is shared: this id exists, but not for this app.
      prisma.product.findFirst.mockResolvedValue(null);

      await expect(
        service.create({ productId: 999, imageUrl: 'x', sortOrder: 1 } as any),
      ).rejects.toThrow(NotFoundException);

      await expect(
        service.create({ productId: 999, imageUrl: 'x', sortOrder: 1 } as any),
      ).rejects.toThrow('Inventory not found');

      expect(prisma.product.findFirst).toHaveBeenCalledWith({
        where: { id: 999, appType: 'MART' },
      });
    });

    it('rejects reassigning an image to another application product', async () => {
      prisma.productImage.findFirst.mockResolvedValue({ id: 1, productId: 1 });
      prisma.product.findFirst.mockResolvedValue(null);

      await expect(
        service.update(1, { productId: 999 } as any),
      ).rejects.toThrow('Inventory not found');
    });
  });
});
