import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    CreateDateColumn,
  } from 'typeorm';
  import { CartItem } from './cart-item.entity';
  
  @Entity('products')
  export class Product {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    name: string;
  
    @Column('decimal', { precision: 10, scale: 2 })
    price: number;
  
    @Column({ name: 'image_url', nullable: true })
    imageUrl: string;
  
    @OneToMany(() => CartItem, (item) => item.product)
    cartItems: CartItem[];
  
    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
  }
  