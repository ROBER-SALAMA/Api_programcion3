import { Module } from '@nestjs/common';
import { TypeOfProductService } from './type-of-product.service';
import { TypeOfProductController } from './type-of-product.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TypeOfProduct } from './entities/type-of-product.entity';

@Module({
  controllers: [TypeOfProductController],
  providers: [TypeOfProductService],
  imports: [TypeOrmModule.forFeature([TypeOfProduct])],
})
export class TypeOfProductModule {}
