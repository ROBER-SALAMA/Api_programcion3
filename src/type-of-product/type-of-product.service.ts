import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateTypeOfProductDto } from './dto/create-type-of-product.dto';
import { UpdateTypeOfProductDto } from './dto/update-type-of-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TypeOfProduct } from './entities/type-of-product.entity';
import { Like, Repository } from 'typeorm';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { SearchTypeOfProductDto } from './dto/search-type-of-product.dto';

@Injectable()
export class TypeOfProductService {

  constructor(
    @InjectRepository(TypeOfProduct) private readonly typeOfProductRepository: Repository<TypeOfProduct>
  ) { }
  async create(createTypeOfProductDto: CreateTypeOfProductDto) {
    try {
      const typeOfProduct = new TypeOfProduct();

      typeOfProduct.type = createTypeOfProductDto.type;
      typeOfProduct.code = createTypeOfProductDto.code;

      await this.typeOfProductRepository.save(typeOfProduct);
      return {
        ok: true,
        message: 'Was created',
        status: HttpStatus.OK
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
      const productsType = await this.typeOfProductRepository.find({ where: { isActivated: true } });

      if (productsType.length > 0) {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
          productsType
        }
      }
      throw new CustomHttpException(
        'TypeOfProduct not found',
        HttpStatus.NOT_FOUND
      )
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async findById(id: number) {
    try {
      const findTypeOfProduct = await this.typeOfProductRepository.findOne({ where: { id, isActivated: true } });

      if (findTypeOfProduct || findTypeOfProduct != null) {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          object: findTypeOfProduct
        }
      } else {
        throw new CustomHttpException(
          'TypeOfProduct not found',
          HttpStatus.NOT_FOUND
        )
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async update(id: number, updateTypeOfProductDto: UpdateTypeOfProductDto) {
    try {
      const findTypeOfProduct = await this.typeOfProductRepository.findOne({ where: { id, isActivated: true } });

      if (findTypeOfProduct || findTypeOfProduct != null) {

        findTypeOfProduct.type = updateTypeOfProductDto.type;
        findTypeOfProduct.code = updateTypeOfProductDto.code;

        await this.typeOfProductRepository.save(findTypeOfProduct);
        return {
          ok: true,
          message: 'Was updated',
          status: HttpStatus.OK
        }
      } else {
        throw new CustomHttpException(
          'TypeOfProduct not found',
          HttpStatus.BAD_REQUEST
        )
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }

  async remove(id: number) {
    try {
      const findTypeOfProduct = await this.typeOfProductRepository.findOne({ where: { id, isActivated: true } });

      if (findTypeOfProduct || findTypeOfProduct != null) {
        findTypeOfProduct.isActivated = false;
        await this.typeOfProductRepository.save(findTypeOfProduct);
        return {
          ok: true,
          message: 'Was deleted',
          status: HttpStatus.OK
        }
      } else {
        throw new CustomHttpException(
          'TypeOfProduct not found',
          HttpStatus.BAD_REQUEST
        )
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async pagination({ limit, page, type, code }: SearchTypeOfProductDto) {
    try {
      const [typeOfProduct, total] = await this.typeOfProductRepository.findAndCount({
        where: {
          isActivated: true,
          type: Like(`%${type}%`),
          code: Like(`%${code}%`)
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (typeOfProduct.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          typeOfProduct,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No Type products found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }
}
