import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CartService } from './cart.service';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Cart')
@ApiBearerAuth('access-token')
@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  @ApiOperation({ summary: 'Add a product to the cart' })
  @ApiResponse({ status: 200, description: 'Product added to the cart' })
  @ApiResponse({ status: 400, description: 'Invalid request' })
  @ApiBody({
    schema: {
      example: {
        productId: 1,
        quantity: 1,
      },
    },
  })
  addToCart(@Req() req, @Body() body: { productId: number; quantity: number }) {
    return this.cartService.addToCart(
      req.user.userId,
      body.productId,
      body.quantity || 1,
    );
  }

  @Get()
  getMyCart(@Req() req) {
    return this.cartService.getMyCart(req.user.userId);
  }
}

