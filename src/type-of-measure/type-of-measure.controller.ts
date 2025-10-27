import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { TypeOfMeasureService } from './type-of-measure.service';
import { CreateTypeOfMeasureDto } from './dto/create-type-of-measure.dto';
import { UpdateTypeOfMeasureDto } from './dto/update-type-of-measure.dto';
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';
import { SearchTypeOfMeasureDto } from './dto/search-type-of-measure.dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

 @UseGuards(JwtAuthGuard)
@Controller('type-of-measure')
export class TypeOfMeasureController {
  constructor(private readonly typeOfMeasureService: TypeOfMeasureService) {}

  @Post()
  create(@Body() createTypeOfMeasureDto: CreateTypeOfMeasureDto) {
    return this.typeOfMeasureService.create(createTypeOfMeasureDto);
  }

  @Get()
  findAll() {
    return this.typeOfMeasureService.findAll();
  }

  @Get('/list')
  listPaginated(@Query() paginateDto: SearchTypeOfMeasureDto) {
    return this.typeOfMeasureService.pagination(paginateDto)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.typeOfMeasureService.findById(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTypeOfMeasureDto: UpdateTypeOfMeasureDto) {
    return this.typeOfMeasureService.update(+id, updateTypeOfMeasureDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.typeOfMeasureService.remove(+id);
  }
}
