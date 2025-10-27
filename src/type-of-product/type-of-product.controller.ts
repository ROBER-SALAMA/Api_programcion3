import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { TypeOfProductService } from './type-of-product.service';
import { CreateTypeOfProductDto } from './dto/create-type-of-product.dto';
import { UpdateTypeOfProductDto } from './dto/update-type-of-product.dto';
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';
import { SearchTypeOfProductDto } from './dto/search-type-of-product.dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

 @UseGuards(JwtAuthGuard)
@Controller('type-of-product')
export class TypeOfProductController {
  constructor(private readonly typeOfProductService: TypeOfProductService) {}

  @Post()
  create(@Body() createTypeOfProductDto: CreateTypeOfProductDto) {
    return this.typeOfProductService.create(createTypeOfProductDto);
  }

  @Get()
  findAll() {
    return this.typeOfProductService.findAll();
  }
  @Get('/list')
  listPaginated(@Query() paginateDto: SearchTypeOfProductDto) {
    return this.typeOfProductService.pagination(paginateDto)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.typeOfProductService.findById(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTypeOfProductDto: UpdateTypeOfProductDto) {
    return this.typeOfProductService.update(+id, updateTypeOfProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.typeOfProductService.remove(+id);
  }
}
