import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, RelationId } from 'typeorm';
import { TypeOfMeasure } from 'src/type-of-measure/entities/type-of-measure.entity';
import { TypeOfProduct } from 'src/type-of-product/entities/type-of-product.entity';

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column()
    code: string;

    @Column({ type: 'decimal', precision: 19, scale: 2, default: 0.0 })
    unitPrice: number;

    @Column({ type: 'decimal', precision: 19, scale: 2, default: 0.0 })
    price: number;

    @Column()
    quantity: number;
    
    @ManyToOne(() => TypeOfProduct)
    typeOfProduct: TypeOfProduct;
  
    @RelationId((product: Product) => product.typeOfProduct)
    typeOfProductId: number

    @ManyToOne(() => TypeOfMeasure)
    typeOfMeasure: TypeOfMeasure;

    @RelationId((product: Product) => product.typeOfMeasure)
    typeOfMeasureId: number

    
    @Column({ default: true })
    isActivated: boolean;
}
