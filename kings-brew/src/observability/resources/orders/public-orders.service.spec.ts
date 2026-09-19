import { Test, TestingModule } from '@nestjs/testing';

import { PublicOrdersService } from './public-orders.service';
import { byOrderItems } from '../../../common/scope/app-scope';
import { PrismaService } from '../../../prisma/prisma.service';

describe('PublicOrdersService', () => {
  let service: PublicOrdersService;
  let prisma: { order: { findMany: jest.Mock; findFirst: jest.Mock } };

  beforeEach(async () => {
    prisma = { order: { findMany: jest.fn(), findFirst: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [PublicOrdersService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<PublicOrdersService>(PublicOrdersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns every order wrapped in { data }, no auth scoping', async () => {
    const orders = [{ id: 1, userId: 1 }, { id: 2, userId: 2 }];
    prisma.order.findMany.mockResolvedValue(orders);

    const result = await service.findAll();

    expect(result).toEqual({ data: orders });
  });

  it('findOne returns { data: null } when the order does not exist', async () => {
    prisma.order.findFirst.mockResolvedValue(null);

    const result = await service.findOne(999);

    expect(result).toEqual({ data: null });
  });

  it('findOne returns the order wrapped in { data } when it exists', async () => {
    const order = { id: 1, userId: 1 };
    prisma.order.findFirst.mockResolvedValue(order);

    const result = await service.findOne(1);

    expect(result).toEqual({ data: order });
  });

  it('only reads rows belonging to this application', async () => {
    prisma.order.findMany.mockResolvedValue([]);
    prisma.order.findFirst.mockResolvedValue(null);

    await service.findAll();
    await service.findOne(1);

    expect(prisma.order.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: byOrderItems }),
    );
    expect(prisma.order.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({ where: expect.objectContaining({ id: 1, ...byOrderItems }) }),
    );
  });
});
