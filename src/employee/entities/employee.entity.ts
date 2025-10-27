import { Column, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, RelationId } from 'typeorm';

import { User } from 'src/user/entities/user.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import { Sale } from 'src/sale/entities/sale.entity';
@Entity()
export class Employee {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    lastName: string;

    @Column()
    code: string;

    @ManyToOne(() => Branch)
    branch: Branch;

    @RelationId((employee: Employee) => employee.branch)
    branchId: number;

    @Column({ default: true })
    isActivated: boolean;

}
