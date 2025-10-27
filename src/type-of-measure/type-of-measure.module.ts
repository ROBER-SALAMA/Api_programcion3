import { Module } from '@nestjs/common';
import { TypeOfMeasureService } from './type-of-measure.service';
import { TypeOfMeasureController } from './type-of-measure.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TypeOfMeasure } from './entities/type-of-measure.entity';

@Module({
  controllers: [TypeOfMeasureController],
  providers: [TypeOfMeasureService],
  imports: [TypeOrmModule.forFeature([TypeOfMeasure])],
})
export class TypeOfMeasureModule {}