import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { RolModule } from './rol/rol.module';
import { UserModule } from './user/user.module';
import { EmployeeModule } from './employee/employee.module';
import { ClientModule } from './client/client.module';
import { AuthModule } from './auth/auth.module';
import { TypeOfMeasureModule } from './type-of-measure/type-of-measure.module';
import { ProductModule } from './product/product.module';
import { TypeOfProductModule } from './type-of-product/type-of-product.module';
import { BranchModule } from './branch/branch.module';
import { SaleDetailsModule } from './sale-details/sale-details.module';
import { SaleModule } from './sale/sale.module';
import { PaymentTypeModule } from './payment-type/payment-type.module';
import { BranchProductModule } from './branch-product/branch-product.module'

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true}),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      logging: true,
      synchronize: true,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
    }),
    UserModule,
    RolModule,
    EmployeeModule,
    ClientModule,
    AuthModule,
    TypeOfMeasureModule,
    ProductModule,
    TypeOfProductModule,
    BranchModule,
    SaleDetailsModule,
    SaleModule,
    PaymentTypeModule,
    BranchProductModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule { }
