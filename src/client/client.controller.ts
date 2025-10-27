import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';

import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';
import { ClientService } from './client.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { SearchBranchDto } from 'src/branch/dto/search-branch.dto';
import { SearchClientDto } from './dto/search-client.dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';


@UseGuards(JwtAuthGuard)

@Controller('client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Post()
  create(@Body() createClientDto: CreateClientDto) {
    return this.clientService.create(createClientDto);
  }

  @Get()
  findAll() {
    return this.clientService.findAll();
  }

  @Get('/list')
  listPaginated(@Query() paginateDto: SearchClientDto) {
    return this.clientService.pagination(paginateDto)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clientService.findById(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto) {
    return this.clientService.update(+id, updateClientDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clientService.remove(+id);
  }
}
