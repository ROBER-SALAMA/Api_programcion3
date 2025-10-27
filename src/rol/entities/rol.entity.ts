import { PrimaryGeneratedColumn, Column, Entity, OneToMany } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
@Entity()
export class Rol {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    rol: string;

    @OneToMany(() => User, (user) => user.rol)
    user: User;

    @Column({ default: true })
    isActivated: boolean;
}
