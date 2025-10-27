import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Product } from './entities/product.entity';
import { TypeOfProduct } from 'src/type-of-product/entities/type-of-product.entity';
import { TypeOfMeasure } from 'src/type-of-measure/entities/type-of-measure.entity';
import { BranchProduct } from 'src/branch-product/entities/branch-product.entity';
import { Branch } from 'src/branch/entities/branch.entity';
@Module({
  controllers: [ProductController],
  providers: [ProductService],
  imports: [TypeOrmModule.forFeature([Product, TypeOfProduct, TypeOfMeasure, BranchProduct, Branch])],
})
export class ProductModule {}
