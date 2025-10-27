import { PartialType } from '@nestjs/swagger';
import { CreateTypeOfProductDto } from './create-type-of-product.dto';

export class UpdateTypeOfProductDto extends PartialType(CreateTypeOfProductDto) {}
