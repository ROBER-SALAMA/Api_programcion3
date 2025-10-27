import { Catch, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRolDto } from './dto/create-rol.dto';
import { UpdateRolDto } from './dto/update-rol.dto';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';

import { InjectRepository } from '@nestjs/typeorm';
import { Rol } from './entities/rol.entity';
import { Like, Repository } from 'typeorm';
import { error } from 'console';
import { SearchRolDto } from './dto/search-rol.dto';

@Injectable()
export class RolService {

  constructor(
    @InjectRepository(Rol) private readonly rolRepository: Repository<Rol>,
  ) {}
  
  async create(createRolDto: CreateRolDto) {
    try {
      
      const rol = new Rol();
      rol.rol = createRolDto.rol;

      await this.rolRepository.save(rol);
      return {
        ok: true,
        message: "Was created"
      }
    } catch (error) {
      console.error(error);
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async findAll() {
    try {
      const findRols = await this.rolRepository.find({ where: { isActivated: true} });

      if (findRols.length > 0 || findRols != null){
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          objects: findRols
        }
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }

  async findById(id: number) {
    try {
      const findRol = await this.rolRepository.findOne({ where: { id } });

      if (!findRol || findRol.isActivated == false){
        return {
          ok: false,
          message: "Was not found",
          status: HttpStatus.NOT_FOUND
        }
      } else {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          object: findRol
        }
      }

    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async update(id: number, updateRolDto: UpdateRolDto) {
    try {
      const rol = await this.rolRepository.findOne({ where: { id } });

      if (!rol || rol.isActivated == false){
        return {
          ok: false,
          message: "Was not found",
          status: HttpStatus.NOT_FOUND
        }
      } else {
        rol.rol = updateRolDto.rol;
        
        await this.rolRepository.save(rol);
        return {
          ok: true,
          message: "Was updated",
          status: HttpStatus.OK
        }
      }
    }catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async remove(id: number) {
    try {
      const findRol = await this.rolRepository.findOne({ where: { id } });

      if(!findRol || findRol.isActivated == false){
        return {
          ok: false,
          message: "Was not found",
          status: HttpStatus.NOT_FOUND
        }
      } else {
        findRol.isActivated = false;
        await this.rolRepository.save(findRol);
        return {
          ok: true,
          message: "Was deleted",
          status: HttpStatus.OK
        }
      }
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async pagination({ limit, page, rol}: SearchRolDto) {
    try {
      const [Rol, total] = await this.rolRepository.findAndCount({
        //relations: { user: true },
        where: {
          isActivated: true,
          rol: Like(`%${rol}%`),
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (Rol.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          Rol,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No Rols found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus())
    }
  }
}
