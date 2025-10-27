import { Injectable, HttpStatus } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { Client } from './entities/client.entity';
import { SearchClientDto } from './dto/search-client.dto';

@Injectable()
export class ClientService {

  constructor(
    @InjectRepository(Client) private readonly clientRepository: Repository<Client>
  ){ }

  async create(createClientDto: CreateClientDto) {
    try {

      const client = new Client();
      client.name = createClientDto.name;
      client.lastName = createClientDto.lastName;
      client.addres = createClientDto.addres;
      client.phone = createClientDto.phone;
      client.dui = createClientDto.dui;

      await this.clientRepository.save(client);
      return {
        ok: true,
        message: 'Was created',
        status: HttpStatus.CREATED
      }

    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async findAll() {
    try {
      const findClient = await this.clientRepository.find({ where: { isActivated: true } });

      if (findClient.length > 0 || findClient != null) {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          objects: findClient
        }
      } else {
        return {
          ok: false,
          message: "Was not found",
          status: HttpStatus.NOT_FOUND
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
      const findClient = await this.clientRepository.findOne({where: { id, isActivated: true }});

      if (findClient || findClient != null) {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          object: findClient
        }
      } else {
        return {
          ok: false,
          message: "Was not found",
          status: HttpStatus.NOT_FOUND
        }
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      );
    }
  }

  async update(id: number, updateClientDto: UpdateClientDto) {
    try {
      const client = await this.clientRepository.findOne({ where: { id, isActivated: true } });

      if(client || client != null) {
        client.name = updateClientDto.name;
        client.lastName = updateClientDto.lastName;
        client.addres = updateClientDto.addres;
        client.phone = updateClientDto.phone;
        client.dui = updateClientDto.dui; // maybe this not need

        await this.clientRepository.save(client);
        return {
          ok: true,
          message: 'Was Updated',
          status: HttpStatus.OK
        }
      } else {
        return {
          ok: false,
          message: "Wasn't Updated",
          status: HttpStatus.BAD_REQUEST
        }
      }

    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async remove(id: number) {
    try {
      const findClient = await this.clientRepository.findOne({ where: { id, isActivated: true } });

      if(findClient || findClient != null) {
        findClient.isActivated = false;
        await this.clientRepository.save(findClient);
        return {
          ok: true,
          message: 'Was deleted',
          status: HttpStatus.OK
        }
      } else {
        return {
          ok: false,
          message: "Wasn't deleted",
          status: HttpStatus.BAD_REQUEST
        }
      }


    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async pagination({ limit, page, name, lastName, dui, addres}: SearchClientDto) {
    try {
      const [client, total] = await this.clientRepository.findAndCount({

        where: {
          isActivated: true,
          name: Like(`%${name}%`),
          lastName: Like(`%${lastName}%`),
          dui: Like(`%${dui}%`),
          addres: Like(`%${addres}%`)
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (client.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          client,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No Clients found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus())
    }
  }
}
