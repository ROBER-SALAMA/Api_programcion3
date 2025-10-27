import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn, RelationId } from 'typeorm';
import { Employee } from 'src/employee/entities/employee.entity';
import { SaleDetail } from 'src/sale-details/entities/sale-detail.entity';

@Entity()
export class Branch {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    address: string;

    @Column()
    cellphone: string;

    @Column({default:1})
    next: number;

    @Column({default:1})
    prev: number;
    
    @Column({ default: true })
    isActivated: boolean;
}
