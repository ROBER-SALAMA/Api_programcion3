import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { BranchProductService } from "./branch-product.service";
import { CreateBranchProductDto } from "./dto/create-branch-product.dto";
import { SearchBranchProductDto } from "./dto/search-branch-product.dto";
import { UpdateBranchProductDto } from "./dto/update-branch-product.dto";
import { JwtAuthGuard } from "src/auth/guard/auth.guard";

// @UseGuards(JwtAuthGuard)
@Controller('branch-product')
export class BranchProductController {
  constructor(private readonly branchProductService: BranchProductService) { }

  @Post()
  create(@Body() createBranchProductDto: CreateBranchProductDto) {
    return this.branchProductService.create(createBranchProductDto);
  }

  @Get()
  findAll() {
    return this.branchProductService.findAll();
  }

  @Get('/find-barcode')
  findByBarCode(@Query() findBarcode: SearchBranchProductDto) {
    return this.branchProductService.findByBarCode(findBarcode);
  }

  @Get('/list-branch/:id')
  listPaginated(@Param('id') id: string, @Query() searchBranchProductDto: SearchBranchProductDto) {
    return this.branchProductService.pagination(+id, searchBranchProductDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBranchProductDto: UpdateBranchProductDto) {
    return this.branchProductService.update(+id, updateBranchProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.branchProductService.remove(+id);
  }
}