import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    CreateDateColumn,
  } from 'typeorm';
import { CartItem } from './cart-item.entity';
  
  @Entity('users')
  export class User {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ unique: true })
    email: string;
  
    @Column({ name: 'password_hash' })
    passwordHash: string;
  
    @OneToMany(() => CartItem, (item) => item.user)
    cartItems: CartItem[];
  
    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
  }
  