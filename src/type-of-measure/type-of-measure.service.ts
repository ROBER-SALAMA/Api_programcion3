import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateTypeOfMeasureDto } from './dto/create-type-of-measure.dto';
import { UpdateTypeOfMeasureDto } from './dto/update-type-of-measure.dto';
import { Like, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';


import { TypeOfMeasure } from './entities/type-of-measure.entity';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { SearchTypeOfMeasureDto } from './dto/search-type-of-measure.dto';

@Injectable()
export class TypeOfMeasureService {

  constructor(
    @InjectRepository(TypeOfMeasure) private readonly typeOfMeasureRepository: Repository<TypeOfMeasure>
  ){ }

  async create(createTypeOfMeasureDto: CreateTypeOfMeasureDto) {
    try {

      const measure = new TypeOfMeasure();
      measure.type = createTypeOfMeasureDto.type;
      measure.code = createTypeOfMeasureDto.code;

      await this.typeOfMeasureRepository.save(measure);
      return {
        ok: true,
        message: 'Was created',
        status: HttpStatus.CREATED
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
      const findMeasure = await this.typeOfMeasureRepository.find({ where: { isActivated: true } });

      if (findMeasure.length > 0 || findMeasure != null) {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
          objects: findMeasure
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

  async findById(id: number) {
    try {
      const findMeasure = await this.typeOfMeasureRepository.findOne({ where: { id, isActivated: true } });

      if (findMeasure || findMeasure != null) {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
          object: findMeasure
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

  async update(id: number, updateTypeOfMeasureDto: UpdateTypeOfMeasureDto) {
    try {
      const findMeasure = await this.typeOfMeasureRepository.findOne({ where: { id } });

      if (!findMeasure || findMeasure.isActivated == false){
        throw new CustomHttpException(
          'Type of measure not found',
          HttpStatus.NOT_FOUND
        )
      }

      findMeasure.type = updateTypeOfMeasureDto.type;
      findMeasure.code = updateTypeOfMeasureDto.code;
      
      await this.typeOfMeasureRepository.save(findMeasure);
      return {
        ok: true,
        message: 'Was updated',
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async remove(id: number) {
    try {
      const findMeasure = await this.typeOfMeasureRepository.findOne({ where: { id, isActivated: true} });

      if (!findMeasure || findMeasure == null) {
        throw new CustomHttpException(
          'Type of measure not found',
          HttpStatus.NOT_FOUND
        )
      } else {
        findMeasure.isActivated = false;
        await this.typeOfMeasureRepository.save(findMeasure);
        return {
          ok: true,
          message: 'Was deleted',
        }
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async pagination({ limit, page, type, code }: SearchTypeOfMeasureDto) {
    try {
      const [typeOfMeasure, total] = await this.typeOfMeasureRepository.findAndCount({
        where: { 
            isActivated: true,
            type: Like(`%${type}%`),
            code: Like(`%${code}%`),
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (typeOfMeasure.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          typeOfMeasure,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No Types of measures found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus())
    }
  }
}
