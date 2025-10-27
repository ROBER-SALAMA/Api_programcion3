import { Module } from '@nestjs/common';
import { SaleService } from './sale.service';
import { SaleController } from './sale.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Employee } from 'src/employee/entities/employee.entity';
import { Client } from 'src/client/entities/client.entity';
import { Sale } from './entities/sale.entity';
import { SaleDetail } from 'src/sale-details/entities/sale-detail.entity';
import { PaymentType } from 'src/payment-type/entities/payment-type.entity';
import { BranchProduct } from 'src/branch-product/entities/branch-product.entity';

@Module({
  controllers: [SaleController],
  providers: [SaleService],
  imports: [TypeOrmModule.forFeature(
    [
      Employee,
      Client,
      Sale,
      SaleDetail,
      PaymentType,
      BranchProduct,
    ]
  )]
})
export class SaleModule { }
