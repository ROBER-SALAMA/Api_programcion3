import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Like, Repository } from 'typeorm';
import { Sale } from './entities/sale.entity';
import { SaleDetail } from 'src/sale-details/entities/sale-detail.entity';
import { Employee } from 'src/employee/entities/employee.entity';
import { Client } from 'src/client/entities/client.entity';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { PaymentType } from 'src/payment-type/entities/payment-type.entity';
import { SearchSaleDto } from './dto/search-sale.dto';
import {
  BranchProduct,
  IBranchProducts,
} from 'src/branch-product/entities/branch-product.entity';

import { numberToWordsEsp } from 'number-to-words-esp';

@Injectable()
export class SaleService {
  constructor(
    @InjectRepository(Sale) private readonly saleRepository: Repository<Sale>,
    @InjectRepository(SaleDetail)
    private readonly saleDetailRepository: Repository<SaleDetail>,
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
    @InjectRepository(PaymentType)
    private readonly paymentTypeRepository: Repository<PaymentType>,
    @InjectRepository(BranchProduct)
    private readonly branchProductRepository: Repository<BranchProduct>,
  ) {}

  async create({
    client,
    paymentType,
    fecEmi,
    horEmi,
    subTotal,
    montoTotalOperacion,
    products,
  }: CreateSaleDto) {
    let total: number;
    let totalPrice: number;
    let totalDiscount: number;
    let totalNotDiscount: number;

    console.log('PRODUCTOS====>>', products);
    const cliente = await this.clientRepository.findOne({
      where: { id: client, isActivated: true },
    });

    const payment = await this.paymentTypeRepository.findOne({
      where: { id: paymentType },
    });

    const sale = new Sale();
    sale.client = cliente;
    sale.paymentType = payment;
    sale.fecEmi = fecEmi as unknown as Date;
    sale.horEmi = horEmi as unknown as Date;

    const dataSale = await this.saleRepository.save(sale);

    for (const product of products) {
      console.log('>>>>>>>>>>>>>>> ID >>>>>>>>', product.id);
      const branchProduct = await this.branchProductRepository.findOne({
        relations: { product: true, branch: true },
        where: { id: product.id },
      });

      console.log('>>>>>>product', branchProduct);

      total = product.quantity * branchProduct.product.price - product.discount;

      const saleDetail = new SaleDetail();
      saleDetail.cantidad = product.quantity;
      saleDetail.montoDescu = product.discount;
      saleDetail.branchProduct = branchProduct;
      saleDetail.sale = dataSale;
      saleDetail.totalItem = total;

      await this.saleDetailRepository.save(saleDetail);

      branchProduct.stock -= product.quantity;
      await this.branchProductRepository.save(branchProduct);

      totalPrice += total;
      totalDiscount += product.discount;
      totalNotDiscount += product.quantity * branchProduct.product.price;
    }

    dataSale.totalPagar = totalPrice;
    const totalPagarTexto = numberToWordsEsp(totalPrice);
    dataSale.totalDescu = totalDiscount;
    dataSale.montoTotalOperacion = totalNotDiscount;

    await this.saleRepository.save(dataSale);

    return {
      ok: true,
      message: 'Sale was created',
      status: HttpStatus.OK,
      sale: dataSale,
      totalPagarTexto,
    };
  }
  catch(error) {
    throw new CustomHttpException(`${error.message}`);
  }

  async findAll() {
    try {
      const sale = await this.saleRepository.find({
        where: { isActivated: true },
        relations: {
          paymentType: true,
          client: true,
        },
      });

      if (sale.length > 0 && sale != null) {
        return {
          ok: true,
          message: 'Objects was found',
          status: HttpStatus.FOUND,
          objects: sale,
        };
      } else {
        return {
          ok: false,
          message: 'Wasnt found',
          status: HttpStatus.NOT_FOUND,
        };
      }
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async findById(id: number) {
    try {
      const findSale = await this.saleRepository.findOne({
        where: { id, isActivated: true },
        relations: {
          paymentType: true,
          client: true,
        },
      });

      if (!findSale || findSale == null || findSale == undefined) {
        return {
          ok: false,
          message: 'Was not found',
          status: HttpStatus.NOT_FOUND,
        };
      } else {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
          object: findSale,
        };
      }
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async update(id: number, updateSaleDto: UpdateSaleDto) {
    try {
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async remove(id: number) {
    try {
      const findSale = await this.saleRepository.findOne({
        where: { id, isActivated: true },
      });

      if (findSale != null) {
        findSale.isActivated = false;
        await this.saleRepository.save(findSale);
        return {
          ok: true,
          message: 'Sale Was deleted',
          status: HttpStatus.OK,
        };
      } else {
        return {
          ok: false,
          message: 'Sale Was not deleted',
          status: HttpStatus.NOT_FOUND,
        };
      }
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async pagination({ limit, page, day }: SearchSaleDto) {
    try {
      const [sale, total] = await this.saleRepository.findAndCount({
        where: {
          isActivated: true,
          fecEmi: day as unknown as Date,
        },
        skip: (page - 1) * limit,
        take: limit,
      });

      if (sale.length > 0) {
        let totalPag: number = total / limit;
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1;
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1;
        let prevPag: number = page <= 1 ? page : page - 1;
        return {
          ok: true,
          sale,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        };
      }
      throw new CustomHttpException('No sale found', HttpStatus.NOT_FOUND);
    } catch (error) {
      throw new CustomHttpException(`${error.message}`);
    }
  }
}
