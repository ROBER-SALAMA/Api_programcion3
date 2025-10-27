import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto, UpdateStockProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, MoreThan, Repository } from 'typeorm';

import { Product } from './entities/product.entity';
import { SearchCodeDto, SearchProductDto } from './dto/serch-product.dto';
import { TypeOfProduct } from 'src/type-of-product/entities/type-of-product.entity';
import { TypeOfMeasure } from 'src/type-of-measure/entities/type-of-measure.entity';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { Branch } from 'src/branch/entities/branch.entity';
import { BranchProduct } from 'src/branch-product/entities/branch-product.entity';

@Injectable()
export class ProductService {

  constructor(
    @InjectRepository(Product) private readonly productRepository: Repository<Product>,
    @InjectRepository(TypeOfProduct) private readonly typeOfProductRepository: Repository<TypeOfProduct>,
    @InjectRepository(TypeOfMeasure) private readonly typeOfMeasureRepository: Repository<TypeOfMeasure>,
    @InjectRepository(BranchProduct) private readonly branchProductRepository: Repository<BranchProduct>,
    @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>
  ) { }

  async create(createProductDto: CreateProductDto) {
    try {
      const typeOfProduct = await this.typeOfProductRepository.findOne({ where: { id: createProductDto.typeOfProductId } });
      const typeOfMeasure = await this.typeOfMeasureRepository.findOne({ where: { id: createProductDto.typeOfMeasureId } });

      const foundProduct = await this.productRepository.findOne({ where: { code: createProductDto.code } });

      if (foundProduct) {
        foundProduct.quantity = foundProduct.quantity + createProductDto.quantity;
        await this.productRepository.save(foundProduct);
        return {
          ok: true,
          product: foundProduct,
          message: 'Code already exist stock was updated',
        }
      }
      if (!typeOfProduct) {
        throw new CustomHttpException(
          'Type of product not found',
          HttpStatus.NOT_FOUND
        )
      }

      if (!typeOfMeasure) {
        throw new CustomHttpException(
          'Type of measure not found',
          HttpStatus.NOT_FOUND
        )
      }

      const product = new Product();
      product.name = createProductDto.name;
      product.description = createProductDto.description;
      product.code = createProductDto.code;
      product.quantity = createProductDto.quantity
      product.price = createProductDto.price;
      product.unitPrice = createProductDto.unitPrice;
      product.typeOfMeasure = typeOfMeasure;
      product.typeOfProduct = typeOfProduct;

      await this.productRepository.save(product);
      const { productId, } = createProductDto;
      const branch = await this.branchRepository.find({ where: {  isActivated: true } });
      let branchProduct = await this.branchProductRepository.findOne({ where: { product: { id: productId } } });
     

      for(const branchId of branch){
        branchProduct = new BranchProduct()
        branchProduct.product = product;
        branchProduct.branch = branchId;
        branchProduct.stock = 0;
        await this.branchProductRepository.save(branchProduct);

      }
      
      return {
        ok: true,
        product,
        message: 'Was created',
        status: HttpStatus.CREATED
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`
      );
    }
  }

  async moveToBranch(id: number) {
    try {
      const branch = await this.branchRepository.findOne({
        relations: {},
        where: { id }
      });

      if (!branch) {
        throw new CustomHttpException('Sucursal no encontrada', HttpStatus.NOT_FOUND);
      }

      const products = await this.productRepository.find({
        where: { isActivated: true, quantity: MoreThan(0) }
      });

      for (const product of products) {
        const existingBranchProduct = await this.branchProductRepository.findOne({
          relations: {
            branch: true, product: true,
          },
          where: {
            branch: { id },
            product: { id: product.id }
          },
        });
      
        if (existingBranchProduct) {
          existingBranchProduct.stock += product.quantity;
          await this.branchProductRepository.save(existingBranchProduct);
        } else {
          const newBranchProduct = new BranchProduct();
          newBranchProduct.branch = branch;
          newBranchProduct.product = product;
          newBranchProduct.stock = product.quantity;
          await this.branchProductRepository.save(newBranchProduct);
        }
        product.quantity = 0;
        await this.productRepository.save(product);
      }

      return {
        ok: true,
        message: 'Was moved',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new CustomHttpException(`${error.message}`);
    }
  }

  async findAll() {
    try {
      const findProduct = await this.productRepository.find({
        where: {
          isActivated: true
        },
        relations: {
          typeOfProduct: true,
          typeOfMeasure: true
        }
      });

      if (findProduct.length > 0) {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
           findProduct
        }
      }
      return {
        ok: false,
        message: 'Was not found',
        status: HttpStatus.NOT_FOUND
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }

  async findById(id: number) {
    try {

      const product = await this.productRepository.findOne({
        where: {
          id,
          isActivated: true
        },
        relations: {
          typeOfProduct: true,
          typeOfMeasure: true
        }
      });

      if (!product) {
        return {
          ok: false,
          message: 'Was not found',
          status: HttpStatus.NOT_FOUND
        }
      }
      return {
        ok: true,
        message: 'Was found',
        status: HttpStatus.FOUND,
        product
      }
    } catch (error) {
      console.error(error)
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    try {

      const findProduct = await this.productRepository.findOne({ where: { id, isActivated: true } });
      const typeOfProduct = await this.typeOfProductRepository.findOne({ where: { id: updateProductDto.typeOfProductId } });
      const typeOfMeasure = await this.typeOfMeasureRepository.findOne({ where: { id: updateProductDto.typeOfMeasureId } });

      if (!typeOfProduct) {
        throw new CustomHttpException(
          'Type of product not found',
          HttpStatus.NOT_FOUND
        )
      }

      if (!typeOfMeasure) {
        throw new CustomHttpException(
          'Type of measure not found',
          HttpStatus.NOT_FOUND
        )
      }

      if (!findProduct) {
        throw new CustomHttpException(
          'Product not found',
          HttpStatus.NOT_FOUND
        )
      }

      findProduct.name = updateProductDto.name;
      findProduct.description = updateProductDto.description;
      findProduct.price = updateProductDto.price;
      findProduct.unitPrice = updateProductDto.unitPrice;
      findProduct.quantity = updateProductDto.quantity;
      findProduct.code = updateProductDto.code;
      findProduct.typeOfProduct = typeOfProduct;
      findProduct.typeOfMeasure = typeOfMeasure;

      await this.productRepository.save(findProduct);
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

  async verifyCode({ code }: SearchCodeDto) {
    try {
      const product = await this.productRepository.findOne({
        where: { code: code },
      });
      if (product) {
        throw new CustomHttpException(
          'Code already in use',
        )

      }
      else {
        return {
          ok: true,
          message: 'Code available',
          status: HttpStatus.OK
        }
      }
    }
    catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
      );
    }
  }
  async updateStock(updateProductDtos: UpdateStockProductDto[]) {
    try {
      for (const updateProductDto of updateProductDtos) {
        const { productId, branchId, quantity } = updateProductDto;

            const product = await this.productRepository.findOne({ where: { id: productId, isActivated: true } });
            const branch = await this.branchRepository.findOne({ where: { id: branchId, isActivated: true } });
            let branchProduct = await this.branchProductRepository.findOne({ where: { product: { id: productId }, branch:{id:branchId} } });
           
            if (!product || isNaN(productId) || !branch || isNaN(branchId)) {
              throw new CustomHttpException(`productId or branchId were not found or they weren't provided, make sure you are introducing a valid producId and branchId`, HttpStatus.BAD_REQUEST);
            }

            if(product.quantity===0 || product.quantity<0){
              throw new CustomHttpException(`stock for  product with id ${product.id} is 0 you need to add more products`, HttpStatus.BAD_REQUEST);

            }
            product.quantity -= quantity;
            if(product.quantity < 0){
              throw new CustomHttpException(`you don't have ${quantity} of product with id ${product.id} the current quantity of products is ${product.quantity + quantity}`, HttpStatus.BAD_REQUEST);

            }
           
            if (!branchProduct) {
              
              if (!branch || !branchId || isNaN(branchId)) {
                throw new CustomHttpException(`BranchId does not exist or it wasn't provided, please introduce a valid branchId`, HttpStatus.BAD_REQUEST);
              }
                branchProduct = new BranchProduct();
                
                branchProduct.product = product;
                branchProduct.branch = branch;
                branchProduct.stock = 0;
            }

            branchProduct.stock += quantity;
            await this.productRepository.save(product);
            await this.branchProductRepository.save(branchProduct);            
        }
        return {
            ok: true,
            message: 'Stock updated successfully',
            status: HttpStatus.OK,
        };
    } catch (error) {
      const status = error instanceof CustomHttpException ? error.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
      throw new CustomHttpException(`${error.message}`, status);
    }
  }
  async remove(id: number) {
    try {
      const findProduct = await this.productRepository.findOne({ where: { id, isActivated: true } });

      if (findProduct || findProduct != null) {

        findProduct.isActivated = false;

        await this.productRepository.save(findProduct);
        return {
          ok: true,
          message: 'Was deleted',
          status: HttpStatus.OK
        }
      } else {
        return {
          ok: false,
          message: 'Was not deleted',
          status: HttpStatus.NOT_FOUND
        }

      }

    } catch (error) {
      const status = error instanceof CustomHttpException ? error.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
      throw new CustomHttpException(
        `${error.message}`,
        status
      );
    }
  }

  async pagination({ limit, page, name, code, typeOfProduct }: SearchProductDto) {
    try {
      const [product, total] = await this.productRepository.findAndCount({
        relations: {
          typeOfProduct: true, typeOfMeasure: true
        },
        where: {
          isActivated: true,
          name: Like(`%${name}%`),
          code: Like(`%${code}%`),
          typeOfProduct: {
            type: Like(`%${typeOfProduct}%`),
          },

        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (product.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          product,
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