import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicCartService } from './public-cart.service';

import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Cart')
@Controller('public/cart')
export class PublicCartController {
  constructor(private readonly publicCartService: PublicCartService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public cart items',
    description: 'Unauthenticated list for dashboard use. Scoped to this application: rows of the other commerce-core applications are never returned.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
        id: 1,
        userId: 1,
        productId: 1,
        quantity: 2,
        user: { id: 1, fullName: 'John Smith', email: 'john@example.com', role: 'CUSTOMER' },
        product: {
          id: 1,
          name: 'Wireless Mouse',
          description: 'Ergonomic wireless mouse with USB-C charging',
          price: 25000,
          stock: 100,
          isActive: true,
        },
      },
    ],
  })
  findAll() {
    return this.publicCartService.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public cart item by id',
    description: 'Returns { data: null } when the id does not exist or belongs to another application.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
      id: 1,
      userId: 1,
      productId: 1,
      quantity: 2,
      user: { id: 1, fullName: 'John Smith', email: 'john@example.com', role: 'CUSTOMER' },
      product: {
        id: 1,
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with USB-C charging',
        price: 25000,
        stock: 100,
        isActive: true,
      },
    },
  })
  findOne(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.publicCartService.findOne(id);
  }
}
