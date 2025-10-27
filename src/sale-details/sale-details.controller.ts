import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { SaleDetailsService } from './sale-details.service';
import { CreateSaleDetailDto } from './dto/create-sale-detail.dto';
import { UpdateSaleDetailDto } from './dto/update-sale-detail.dto';
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';
import { SearchSaleDetailsDto } from './dto/search-sale-details.dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

 @UseGuards(JwtAuthGuard)
@Controller('sale-details')
export class SaleDetailsController {
  constructor(private readonly saleDetailsService: SaleDetailsService) {}

  @Post()
  create(@Body() createSaleDetailDto: CreateSaleDetailDto) {
    return this.saleDetailsService.create(createSaleDetailDto);
  }

  @Get()
  findAll() {
    return this.saleDetailsService.findAll();
  }

  @Get('/list')
  listPaginated(@Query() paginateDto: SearchSaleDetailsDto) {
    return this.saleDetailsService.pagination(paginateDto)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.saleDetailsService.findById(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSaleDetailDto: UpdateSaleDetailDto) {
    return this.saleDetailsService.update(+id, updateSaleDetailDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.saleDetailsService.remove(+id);
  }
}
