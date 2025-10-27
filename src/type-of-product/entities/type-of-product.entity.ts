import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from "typeorm";
import { Product } from "src/product/entities/product.entity";
@Entity()
export class TypeOfProduct {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    type: string;

    @Column()
    code: string;

    @OneToMany( () => Product, (product) => product.typeOfProduct)
    product: Product;

    @Column({ default: true })
    isActivated: boolean
}