import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { Sale } from 'src/sale/entities/sale.entity';

@Entity()
export class Client {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    lastName: string;

    @Column()
    addres: string;

    @Column()
    phone: string;

    @Column()
    dui: string

    @OneToMany( () => Sale, (sale) => sale.client)
    sale: Sale;

    @Column({ default: true})
    isActivated: boolean;
}
