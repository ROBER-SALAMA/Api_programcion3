import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { SaleService } from './sale.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';
import { SearchSaleDto } from './dto/search-sale.dto';
import { CreateSaleDetailDto } from 'src/sale-details/dto/create-sale-detail.dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

 @UseGuards(JwtAuthGuard)
@Controller('sale')
export class SaleController {
  constructor(private readonly saleService: SaleService) { }

  @Post()
  create(@Body() createSaleDto: CreateSaleDto) {
    return this.saleService.create(createSaleDto);
  }

  @Get()
  findAll() {
    return this.saleService.findAll();
  }

  @Get('list')
  listPaginated(@Query() searchSaleDto: SearchSaleDto) {
    return this.saleService.pagination(searchSaleDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.saleService.findById(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSaleDto: UpdateSaleDto) {
    return this.saleService.update(+id, updateSaleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.saleService.remove(+id);
  }
}
