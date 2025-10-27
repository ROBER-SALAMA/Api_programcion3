import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsOptional,
  IsBoolean,
  IsDate,
  IsArray,
} from 'class-validator';
import {
  BranchProduct,
  IBranchProducts,
} from 'src/branch-product/entities/branch-product.entity';

export class CreateSaleDto {
  @IsOptional()
  @IsNumber()
  client: number;

  @IsNotEmpty()
  @IsNumber()
  paymentType: number;

  @IsOptional()
  @IsNumber()
  montoTotalOperacion: number;

  @IsOptional()
  @IsNotEmpty()
  totalPagar: number;

  @IsOptional()
  @IsString()
  totalLetras: string;

  @IsOptional()
  @IsDate()
  fecEmi: Date;

  @IsOptional()
  @IsDate()
  horEmi: Date;

  @IsOptional()
  @IsNumber()
  porcentajeDescuento: number;

  @IsOptional()
  @IsNumber()
  totalDescu: number;

  @IsOptional()
  @IsString()
  numeroControl;

  @IsOptional()
  @IsString()
  codigoGeneracion;

  @IsOptional()
  @IsString()
  tipoDte;

  @IsOptional()
  @IsNumber()
  totalNoSuj;

  @IsOptional()
  @IsNumber()
  totalExenta;

  @IsOptional()
  @IsNumber()
  totalGravada;

  @IsOptional()
  @IsNumber()
  subTotalVentas;

  @IsOptional()
  @IsNumber()
  descuNoSuj;

  @IsOptional()
  @IsNumber()
  descuExenta;

  @IsOptional()
  @IsNumber()
  descuGravada;

  @IsOptional()
  @IsNumber()
  subTotal;

  @IsOptional()
  @IsNumber()
  totalIva;

  @IsOptional()
  @IsString()
  pathJson;

  @IsOptional()
  @IsString()
  pathPdf;

  @IsArray()
  @IsNotEmpty()
  products: IBranchProducts[] = [];
}
