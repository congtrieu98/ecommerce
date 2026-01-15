import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';
import { Product } from './entities/product.entity';
import { User } from './entities/user.entity';

export const AppDataSource = new DataSource({
  type: 'mariadb',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [User, Product, CartItem],
  synchronize: true,
  logging: false,
});
