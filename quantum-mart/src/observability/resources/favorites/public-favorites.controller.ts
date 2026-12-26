import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicFavoritesService } from './public-favorites.service';

import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Favorites')
@Controller('public/favorites')
export class PublicFavoritesController {
  constructor(
    private readonly publicFavoritesService: PublicFavoritesService,
  ) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public favorites',
    description: 'Unauthenticated list for dashboard use. Scoped to this application: rows of the other commerce-core applications are never returned.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
        id: 1,
        userId: 1,
        productId: 1,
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
    return this.publicFavoritesService.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public favorite by id',
    description: 'Returns { data: null } when the id does not exist or belongs to another application.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
      id: 1,
      userId: 1,
      productId: 1,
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
    return this.publicFavoritesService.findOne(id);
  }
}
