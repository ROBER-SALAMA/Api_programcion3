import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './entities/user.entity';
import { Rol } from 'src/rol/entities/rol.entity';
import { Employee } from 'src/employee/entities/employee.entity';

@Module({
  controllers: [UserController],
  providers: [UserService],
  imports: [TypeOrmModule.forFeature([User, Rol, Employee])],
})
export class UserModule {}
