import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { CartItem } from 'src/entities/cart-item.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from 'src/entities/product.entity';
import { User } from 'src/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([CartItem, Product, User]),
  ],
  controllers: [CartController],
  providers: [CartService]
})
export class CartModule {}
