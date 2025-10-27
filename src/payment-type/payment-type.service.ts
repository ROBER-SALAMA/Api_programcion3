import { error } from 'console';
import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

import { CreatePaymentTypeDto } from './dto/create-payment-type.dto';
import { UpdatePaymentTypeDto } from './dto/update-payment-type.dto';
import { PaymentType } from './entities/payment-type.entity';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { SearchPaymentTypeDto } from './dto/search-payment-type.dto';

@Injectable()
export class PaymentTypeService {

  constructor(
    @InjectRepository(PaymentType) private readonly paymentTypeRepository: Repository<PaymentType>,
  ) { }

  async create(createPaymentTypeDto: CreatePaymentTypeDto) {
    try {

      const paymetType = new PaymentType();
      paymetType.type = createPaymentTypeDto.type;

      await this.paymentTypeRepository.save(paymetType);
      return {
        ok: true,
        message: 'Was created',
        status: HttpStatus.CREATED,
      }

    } catch (error) {
      throw new CustomHttpException(`${error.message}`);
    }
  }


  async findAll() {
    try {
      const paymentTypes = await this.paymentTypeRepository.find({ where: { isActivated: true } });

      if (paymentTypes.length > 0 || paymentTypes != null) {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          paymentTypes
        }
      } else {
        return {
          ok: false,
          
          
          status: HttpStatus.NOT_FOUND
        }
      }

    } catch (error) {
      throw new CustomHttpException(`${error.message}`);
    }
  }

  async findOne(id: number) {
    try {
      const findPaymentType = await this.paymentTypeRepository.findOne({ where: { id, isActivated: true } });

      if (findPaymentType || findPaymentType != null) {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
          object: findPaymentType
        }
      } else {
        return {
          ok: false,
          message: 'Not found',
          status: HttpStatus.NOT_FOUND 
        }
      }

    } catch (error) {
      throw new CustomHttpException(`${error.message}`);
    }
  }

  async update(id: number, updatePaymentTypeDto: UpdatePaymentTypeDto) {
    try {

      const paymentType = await this.paymentTypeRepository.findOne({ where: { id, isActivated: true }});

      if (!paymentType || paymentType == null || paymentType == undefined) {
        throw new CustomHttpException('Payment type not found');
      } else {

        paymentType.type = updatePaymentTypeDto.type;
        await this.paymentTypeRepository.save(paymentType);
        return {
          ok : true, 
          message: 'Was updated',
          status: HttpStatus.OK
        }
      }

    } catch (error) {
      throw new CustomHttpException(`${error.message}`);
    }
  }

  async remove(id: number) {
    try {

      const paymentType = await this.paymentTypeRepository.findOne({ where: { id, isActivated: true } });

      if (!paymentType || paymentType == null || paymentType == undefined) {
        throw new CustomHttpException('Payment type not found');
      } else {

        paymentType.isActivated = false;

        await this.paymentTypeRepository.save(paymentType);
        return {
          ok : true, 
          message: 'Was deleted',
          status: HttpStatus.OK
        }
      }
    } catch (error) {
      throw new CustomHttpException(`${error.message}`);
    }
  }

  async pagination({ limit, page, type }: SearchPaymentTypeDto) {
    try {
      const [paymentType, total] = await this.paymentTypeRepository.findAndCount({
        where: {
            isActivated: true,
            type: Like(`%${type}%`),
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (paymentType.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          paymentType,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No paymens type found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus())
    }
  }
}
