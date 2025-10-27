import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Put } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto, UpdateStockProductDto } from './dto/update-product.dto';
import { SearchCodeDto, SearchProductDto } from './dto/serch-product.dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

//  @UseGuards(JwtAuthGuard)
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productService.create(createProductDto);
  }

  @Get()
  findAll() {
    return this.productService.findAll();
  }

  @Get('/verify-code')
  verifyCode(@Query() code: SearchCodeDto) {
    return this.productService.verifyCode(code);
  }

  @Get('/list')
  listPaginated(@Query() searchProductDto: SearchProductDto) {
    return this.productService.pagination(searchProductDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findById(+id);
  }

  @Patch('/move-stock/:id')
  moveStock(@Param('id') id: string) {
    return this.productService.moveToBranch(+id);
  }

  @Patch('/update-stock')
  updateStock(@Body() updateProductDtos: UpdateStockProductDto[]) {
    return this.productService.updateStock(updateProductDtos);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(+id);
  }
}
