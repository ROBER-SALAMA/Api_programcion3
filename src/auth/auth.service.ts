import { Injectable, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';

import { User } from '../user/entities/user.entity';
import { Repository } from 'typeorm';
import { LoginDto } from './entities/dto/login-dto';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private JwtService: JwtService
  ) { }

  async loggin({ email, password }: LoginDto) {
    try {
      console.log(email, password);
      const user = await this.userRepository.findOne({
        relations: {
          rol: true
        },
        where: {
          email
        }
      })

      if (!user || user === null) {
        throw new CustomHttpException(
          'Email not found',
          HttpStatus.UNAUTHORIZED
        )
      }

      if (user.isActivated == false) {
        throw new CustomHttpException(
          'User not activated',
          HttpStatus.UNAUTHORIZED
        )
      }

      if (!user.checkPassword(password)) {
        throw new CustomHttpException(
          'Email or password invalid',
          HttpStatus.UNAUTHORIZED
        )
      }

      user.password = undefined;
      const payload = { sub: user.id, email: user.email };
      const token = this.JwtService.sign(payload);
      return {
        ok: true,
        user,
        token
      }

    } catch (error) {
      console.log(error);
      throw new CustomHttpException(
        `${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR
      )
    }
  }
}
