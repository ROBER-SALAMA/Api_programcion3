import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  RelationId,
} from 'typeorm';
import { Client } from 'src/client/entities/client.entity';
import { PaymentType } from 'src/payment-type/entities/payment-type.entity';

@Entity('sale')
export class Sale {
  @ManyToOne(() => Client)
  client: Client;

  @RelationId((sale: Sale) => sale.client)
  clientId: number;

  @ManyToOne(() => PaymentType, (paymentType) => paymentType.sale)
  paymentType: PaymentType;

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: 'N/A' })
  numeroControl: string;

  @Column({ default: 'N/A' })
  codigoGeneracion: string;

  @Column({ default: 'N/A' })
  tipoDte: string;

  @Column({ type: 'date' })
  fecEmi: Date;

  @Column({ type: 'time' })
  horEmi: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  totalNoSuj: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  totalExenta: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  totalGravada: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  subTotalVentas: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  descuNoSuj: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  descuExenta: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  descuGravada: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  porcentajeDescuento: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  totalDescu: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  subTotal: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  totalIva: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  montoTotalOperacion: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  totalPagar: number;

  @Column({ default: 'N/A' })
  totalLetras: string;

  @Column({ default: 'N/A' })
  pathPdf: string;

  @Column({ default: 'N/A' })
  pathJson: string;

  @Column({ default: true })
  isActivated: boolean;
}
