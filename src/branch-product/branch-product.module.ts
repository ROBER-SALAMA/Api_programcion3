import { Module } from '@nestjs/common';
import { BranchProductService } from './branch-product.service';
import { BranchProductController } from './branch-product.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BranchProduct } from './entities/branch-product.entity';
import { Branch } from '../branch/entities/branch.entity';
import { Product } from '../product/entities/product.entity';

@Module({
  controllers: [BranchProductController],
  providers: [BranchProductService],
  imports: [TypeOrmModule.forFeature([BranchProduct, Product, Branch])],
})
export class BranchProductModule {}
