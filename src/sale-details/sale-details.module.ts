import { Module } from '@nestjs/common';
import { SaleDetailsService } from './sale-details.service';
import { SaleDetailsController } from './sale-details.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SaleDetail } from './entities/sale-detail.entity';
import { Branch } from 'src/branch/entities/branch.entity';

@Module({
  controllers: [SaleDetailsController],
  providers: [SaleDetailsService],
  imports: [TypeOrmModule.forFeature([SaleDetail, Branch])],
})
export class SaleDetailsModule {}
