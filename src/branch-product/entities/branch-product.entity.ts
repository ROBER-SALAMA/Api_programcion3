import { Branch } from "src/branch/entities/branch.entity";
import { Product } from "src/product/entities/product.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, RelationId } from "typeorm";

@Entity()
export class BranchProduct {
  @PrimaryGeneratedColumn()
  id: number

  @ManyToOne(() => Branch)
  branch: Branch;

  @RelationId((branchProduct: BranchProduct) => branchProduct.branch)
  branchId: number

  @ManyToOne(() => Product)
  product: Product;

  @RelationId((brancProduct: BranchProduct) => brancProduct.product)
  productId: number

  @Column()
  stock: number

  @Column({ default: true })
  isActivated: boolean
}

export interface IBranchProducts {
  id: number
  quantity: number
  discount: number
}