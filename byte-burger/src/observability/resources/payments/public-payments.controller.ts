import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicPaymentsService } from './public-payments.service';

import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Payments')
@Controller('public/payments')
export class PublicPaymentsController {
  constructor(private readonly publicPaymentsService: PublicPaymentsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public payments',
    description: 'Unauthenticated list for dashboard use. Scoped to this application: rows of the other commerce-core applications are never returned.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
        id: 1,
        orderId: 1,
        amount: 50000,
        method: 'BANK_TRANSFER',
        status: 'PENDING',
        order: {
          id: 1,
          orderNumber: 'BB-1750000000000',
          user: { id: 1, fullName: 'John Smith', email: 'john@example.com', role: 'CUSTOMER' },
          items: [
            { id: 1, productId: 1, product: { id: 1, name: 'Classic Cheese Burger', price: 25000 } },
          ],
        },
      },
    ],
  })
  findAll() {
    return this.publicPaymentsService.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public payment by id',
    description: 'Returns { data: null } when the id does not exist or belongs to another application.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
      id: 1,
      orderId: 1,
      amount: 50000,
      method: 'BANK_TRANSFER',
      status: 'PENDING',
      order: {
        id: 1,
        orderNumber: 'BB-1750000000000',
        user: { id: 1, fullName: 'John Smith', email: 'john@example.com', role: 'CUSTOMER' },
        items: [
          { id: 1, productId: 1, product: { id: 1, name: 'Classic Cheese Burger', price: 25000 } },
        ],
      },
    },
  })
  findOne(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.publicPaymentsService.findOne(id);
  }
}
