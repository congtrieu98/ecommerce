import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
  } from 'typeorm';
  import { User } from './user.entity';
  import { Product } from './product.entity';
  
  @Entity('cart_items')
  export class CartItem {
    @PrimaryGeneratedColumn()
    id: number;
  
    @ManyToOne(() => User, (user) => user.cartItems, { onDelete: 'CASCADE' })
    user: User;
  
    @ManyToOne(() => Product, (product) => product.cartItems, { eager: true })
    product: Product;
  
    @Column({ default: 1 })
    quantity: number;
  }
  