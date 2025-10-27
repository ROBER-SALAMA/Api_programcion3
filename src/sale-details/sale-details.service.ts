import { HttpStatus, Injectable } from '@nestjs/common';
import { Between, Equal, Like, MoreThanOrEqual, Repository } from 'typeorm';
import { CreateSaleDetailDto } from './dto/create-sale-detail.dto';
import { UpdateSaleDetailDto } from './dto/update-sale-detail.dto';
import { InjectRepository } from '@nestjs/typeorm';

import { SaleDetail } from './entities/sale-detail.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { SearchSaleDetailsDto } from './dto/search-sale-details.dto';

@Injectable()
export class SaleDetailsService {

  constructor(
    @InjectRepository(SaleDetail) private readonly saleDetailRepository: Repository<SaleDetail>,
    @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>
  ) { }
  async create(createSaleDetailDto: CreateSaleDetailDto) {
    try {

      return {
        ok: true,
        message: 'Was created',
        status: HttpStatus.CREATED,
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async findAll() {
    try {

      const findSaleDetail = await this.saleDetailRepository.find({
        where: { isActivated: true }
      });

      if (findSaleDetail.length > 0 || findSaleDetail != null) {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          objects: findSaleDetail
        }
      } else {
        return {
          ok: false,
          message: "Was not found",
          status: HttpStatus.NOT_FOUND
        }
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async findById(id: number) {
    try {

      const findSaleDetail = await this.saleDetailRepository.findOne({ where: { id, isActivated: true } });

      if (findSaleDetail || findSaleDetail != null) {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.OK,
          object: findSaleDetail
        }
      } else {
        return {
          ok: false,
          message: 'Was not found',
          status: HttpStatus.NOT_FOUND
        }
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async update(id: number, updateSaleDetailDto: UpdateSaleDetailDto) {
    try {

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async remove(id: number) {
    try {
      const findSaleDetail = await this.saleDetailRepository.findOne({ where: { id, isActivated: true } });

      if (!findSaleDetail) {
        throw new CustomHttpException(
          'SaleDetail not found',
          HttpStatus.NOT_FOUND
        )
      }

      findSaleDetail.isActivated = false;
      await this.saleDetailRepository.save(findSaleDetail);
      return {
        ok: true,
        message: 'Was deleted',
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async pagination({ limit, page, branch, normalPrice }: SearchSaleDetailsDto) {
    try {
      const [saleDetails, total] = await this.saleDetailRepository.findAndCount({
        where: {
          isActivated: true,
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (saleDetails.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          saleDetails,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No sale detais found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }
}
