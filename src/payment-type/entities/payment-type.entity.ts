import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";

import { Sale } from "src/sale/entities/sale.entity";

@Entity()
export class PaymentType {
    
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    type: string;

    @OneToMany( () => Sale, (sale) => sale.paymentType)
    sale: Sale;

    @Column({ default: true })
    isActivated: boolean;

}