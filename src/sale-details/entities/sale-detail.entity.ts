import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, RelationId } from "typeorm";
import { Sale } from "src/sale/entities/sale.entity"
import { BranchProduct } from "src/branch-product/entities/branch-product.entity";

@Entity()
export class SaleDetail {

    @ManyToOne(() => BranchProduct)
    branchProduct: BranchProduct;

    @RelationId((saleDetail: SaleDetail) => saleDetail.branchProduct)
    branchProductId: number;

    @ManyToOne(() => Sale)
    sale: Sale;

    @RelationId((saleDetail: SaleDetail) => saleDetail.sale)
    saleId: number;

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    cantidad: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
    montoDescu: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
    ventaNoSuj: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
    ventaExenta: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
    ventaGravada: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
    totalItem: number;

    @Column({ default: true })
    isActivated: boolean;
}