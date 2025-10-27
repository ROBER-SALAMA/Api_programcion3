import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, RelationId } from "typeorm";
import * as bcrypt from 'bcrypt';

import { Rol } from "src/rol/entities/rol.entity";
import { Employee } from "src/employee/entities/employee.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column()
    password: string;

    @ManyToOne( () => Rol)
    rol: Rol;

    @RelationId((user: User) => user.rol)
    rolId: number;

    @ManyToOne( () => Employee)
    employee: Employee

    @RelationId((user: User) => user.employee)
    employeeId: number;

    @Column({ default: true })
    isActivated: boolean; 

    checkPassword(password: string): boolean {
        return bcrypt.compareSync(password, this.password);
    }
    hashPassword(): void {
        const salt = bcrypt.genSaltSync(10);
        this.password = bcrypt.hashSync(this.password, salt);
      }
}