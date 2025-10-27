import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BranchProduct } from './entities/branch-product.entity';
import { Like, Repository } from 'typeorm';
import { Product } from 'src/product/entities/product.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import { CreateBranchProductDto } from './dto/create-branch-product.dto';
import { SearchBranchProductDto } from './dto/search-branch-product.dto';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { UpdateBranchProductDto } from './dto/update-branch-product.dto';

@Injectable()
export class BranchProductService {
  constructor(
    @InjectRepository(BranchProduct) private readonly branchProductRepository: Repository<BranchProduct>,
    @InjectRepository(Product) private readonly productRepository: Repository<Product>,
    @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>
  ) { }

  async create(createBranchProductDto: CreateBranchProductDto) {
    try {
      const findProduct = await this.productRepository.findOne({ where: { id: createBranchProductDto.product } });
      if (!findProduct) {
        throw new CustomHttpException(
          'Product not found',
          HttpStatus.NOT_FOUND
        )
      }
      const findBranch = await this.branchRepository.findOne({ where: { id: createBranchProductDto.branch } });
      if (!findBranch) {
        throw new CustomHttpException(
          'Branch not found',
          HttpStatus.NOT_FOUND
        )
      }

      const foundBranchProduct = await this.branchProductRepository.findOne({
        where: {
          product: { id: createBranchProductDto.product },
          branch: { id: createBranchProductDto.branch }
        }
      });

      if (foundBranchProduct) {
        foundBranchProduct.stock = foundBranchProduct.stock + createBranchProductDto.quantity;
        await this.branchProductRepository.save(foundBranchProduct);
        return {
          ok: true,
          message: 'Was added',
          branchProduct: foundBranchProduct
        }
      }

      const branchProduct = new BranchProduct();
      branchProduct.branch = findBranch
      branchProduct.product = findProduct
      branchProduct.stock = createBranchProductDto.quantity

      await this.branchProductRepository.save(branchProduct);
      return {
        ok: true,
        message: 'Was created',
        branchProduct,
      }


    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
      );
    }
  }

  async findAll() {
    try {
      const branchProducts = await this.branchProductRepository.find({
        where: {
          isActivated: true
        }
      })
      if (branchProducts) {
        return {
          ok: true,
          branchProducts
        }
      }
      return {
        ok: false,
        message: 'Was not found',
        status: HttpStatus.NOT_FOUND
      }
    } catch (error) {

    }
  }

  async findById(id: number) {
    try {

      const branchProduct = await this.branchProductRepository.findOne({
        where: {
          id,
          isActivated: true
        },
        relations: {
          branch: true,
          product: true
        }
      });

      if (!branchProduct) {
        return {
          ok: false,
          message: 'Was not found',
          status: HttpStatus.NOT_FOUND
        }
      }
      return {
        ok: true,
        branchProduct,
        status: HttpStatus.FOUND,
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }

  async findByBarCode({ code }: SearchBranchProductDto) {
    try {
      console.log('--------', code);
      const branchProduct = await this.branchProductRepository.findOne({
        relations: {
          branch: true,
          product: true
        },
        where: {
          product: { code: Like(`%${code}%`) },
          isActivated: true
        },

      });
      console.log('product:----------------');
      if (!branchProduct) {
        return {
          ok: false,
          message: 'Was not found',
          status: HttpStatus.NOT_FOUND
        }
      }
      return {
        ok: true,
        branchProduct,
        status: HttpStatus.FOUND,
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }
  async update(id: number, updateBranchProductDto: UpdateBranchProductDto) {
    try {

      const branchProduct = await this.branchProductRepository.findOne({ where: { id, isActivated: true } });
      const branch = await this.branchRepository.findOne({ where: { id: updateBranchProductDto.branch } });
      const product = await this.productRepository.findOne({ where: { id: updateBranchProductDto.product } });

      if (!product) {
        throw new CustomHttpException(
          'Product not found',
          HttpStatus.NOT_FOUND
        )
      }

      if (!branch) {
        throw new CustomHttpException(
          'Branch not found',
          HttpStatus.NOT_FOUND
        )
      }

      if (!branchProduct) {
        throw new CustomHttpException(
          'Product not found',
          HttpStatus.NOT_FOUND
        )
      }

      branchProduct.branch = branch,
        branchProduct.product = product,
        branchProduct.stock = updateBranchProductDto.quantity;

      await this.branchProductRepository.save(branchProduct);
      return {
        ok: true,
        message: 'Was updated',
        status: HttpStatus.OK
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
      const branchProduct = await this.branchProductRepository.findOne({ where: { id, isActivated: true } });

      if (!branchProduct) {
        return {
          ok: false,
          message: 'Not found',
          status: HttpStatus.NOT_FOUND
        }
      }

      branchProduct.isActivated = false;
      await this.branchProductRepository.save(branchProduct);
      return {
        ok: true,
        message: 'Was deleted',
        status: HttpStatus.OK
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }

  async pagination(id: number, { page, limit, type, product }: SearchBranchProductDto) {
    try {
      const [branchProducts, total] = await this.branchProductRepository.findAndCount({
        relations: {
          branch: true, product: { typeOfProduct: true }
        },
        where: {
          branch: { id },
          isActivated: true,
          product: {
            name: Like(`%${product}%`),
            typeOfProduct: { type: Like(`%${type}%`) }
          },
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (branchProducts.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          branchProducts,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No Products found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(`${error.message}`,)
    }
  }
}
