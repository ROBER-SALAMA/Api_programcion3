import { Product } from 'src/product/entities/product.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class TypeOfMeasure {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    type: string;

    @Column()
    code: string;

    @OneToMany( () => Product, (product) => product.typeOfMeasure)
    product: Product;

    @Column({ default: true })
    isActivated: boolean;
}
