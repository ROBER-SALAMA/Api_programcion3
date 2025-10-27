import { UpdatePasswordDto } from './dto/update-password-dto';
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity';
import { Rol } from 'src/rol/entities/rol.entity';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { SearchUserDto } from './dto/search-user.dto';
import { Employee } from 'src/employee/entities/employee.entity';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    @InjectRepository(Rol) private readonly rolRepository: Repository<Rol>,
    @InjectRepository(Employee) private readonly employeeRepository: Repository<Employee>
  ) { }
  async create(createUserDto: CreateUserDto) {
    const saltRounds: number = 10;
    const hashedPassword = await bcrypt.hash(createUserDto.password, saltRounds);

    try {
      const employee = await this.employeeRepository.findOne({ where: { id: createUserDto.employeeId } });

      if (!employee) {
        throw new CustomHttpException(
          'Employee not found',
          HttpStatus.NOT_FOUND
        );
      }
      const rol = await this.rolRepository.findOne({ where: { id: createUserDto.rolId } });

      if (!rol || rol.isActivated == false) {
        throw new CustomHttpException(
          'Rol not found',
          HttpStatus.NOT_FOUND
        );
      }

      const user = new User();
      user.email = createUserDto.email;
      user.password = hashedPassword;
      user.rol = rol;
      user.employee = employee;

      await this.userRepository.save(user);
      return {
        ok: true,
        message: 'Was created',
        status: HttpStatus.CREATED,
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`
        , error.getStatus()
      );
    }
  }

  async findAll() {
    try {
      const findUser = await this.userRepository.find({
        where: {
          isActivated: true
        }
        ,
        relations: {
          rol: true,
          employee: true
        }
      });
      if (findUser.length > 0 || findUser != null) {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          objects: findUser
        }
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async findById(id: number) {
    try {
      const findUser = await this.userRepository.findOne({ where: { id } });
      if (!findUser || findUser == null) {
        throw new CustomHttpException(
          'User not found',
          HttpStatus.NOT_FOUND
        );
      } else {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
          object: findUser
        }
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const user = await this.userRepository.findOne({ where: { id } });
      const rol = await this.rolRepository.findOne({ where: { id: updateUserDto.rolId } });
      const employee = await this.employeeRepository.findOne({ where: { id: updateUserDto.employeeId } });

      if (!user || user.isActivated == false) {
        throw new CustomHttpException(
          'User not found',
          HttpStatus.NOT_FOUND
        );}

        user.email = updateUserDto.email;
        user.rol = rol;
        user.employee = employee;

        await this.userRepository.save(user);
        return {
          ok: true,
          message: 'User Was Updated',
          status: HttpStatus.OK
        }
      } catch (error) {
        throw new CustomHttpException(
          `${error.message}`,
          error.getStatus()
        )
      }
    }

  async updatePassword(id: number, { currentPassword, newPassword }: UpdatePasswordDto) {
      try {
        const user = await this.userRepository.findOne({ where: { id, isActivated: true } });

        if (!user || user.isActivated === false) {
          throw new CustomHttpException('User not found',)
        }
        const compare = await bcrypt.compare(currentPassword, user.password);
        if (!compare) {
          throw new CustomHttpException('Current password is incorrect');
        }

        user.password = newPassword
        user.hashPassword()
        await this.userRepository.save(user);
        return { ok: true, message: 'Password updated successfully' };
      } catch (error) {
        throw new CustomHttpException(`${error.message}`);
      }

    }

  async remove(id: number) {
      try {
        const findUser = await this.userRepository.findOne({ where: { id } });

        if (!findUser || findUser.isActivated == false) {
          throw new CustomHttpException(
            'User not found',
            HttpStatus.NOT_FOUND
          );
        } else {
          findUser.isActivated = false;
          await this.userRepository.save(findUser);
          return {
            ok: true,
            message: 'Was deleted',
            status: HttpStatus.OK
          }
        }
      } catch (error) {
        throw new CustomHttpException(
          `${error.message} `,
          error.getStatus()
        )
      }
    }

  async pagination({ limit, page, email }: SearchUserDto) {
      try {
        const [user, total] = await this.userRepository.findAndCount({
          relations: { rol: true, employee: true },
          where: {
            isActivated: true,
            email: Like(`%${email}%`),
          },
          skip: (page - 1) * limit,
          take: limit,
        })

        if (user.length > 0) {
          let totalPag: number = total / limit
          if (totalPag % 1 !== 0) {
            totalPag = Math.trunc(totalPag) + 1
          }
          let nextPag: number = page >= totalPag ? page : Number(page) + 1
          let prevPag: number = page <= 1 ? page : page - 1
          return {
            ok: true,
            user,
            total,
            totalPag,
            currentPag: Number(page),
            nextPag,
            prevPag,
            status: HttpStatus.OK,
          }
        }
        throw new CustomHttpException('No Users found', HttpStatus.NOT_FOUND)
      } catch (error) {
        throw new CustomHttpException(`${error.message}`, error.getStatus())
      }
    }
  }
