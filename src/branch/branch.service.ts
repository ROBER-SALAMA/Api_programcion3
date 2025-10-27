import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';


import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { Branch } from './entities/branch.entity';
import { SearchBranchDto } from './dto/search-branch.dto';

@Injectable()
export class BranchService {

  constructor(
    @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>,
  ) { }
  async create(createBranchDto: CreateBranchDto) {
    try {
      //const findBranch = this.branchRepository.create(createBranchDto);

      const branch = new Branch();
      branch.name = createBranchDto.name;
      branch.address = createBranchDto.address;
      branch.cellphone = createBranchDto.cellphone;

      await this.branchRepository.save(branch);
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

      const findBranch = await this.branchRepository.find({ where: { isActivated: true } });

      if (findBranch.length > 0 ) {
        return {
          ok: true,
          message: "List of Branches",
          findBranch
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
      )
    }
  }

  async findOne(id: number) {
    try {
      const findBrnch = await this.branchRepository.findOne({ where: { id, isActivated: true } });

      if (findBrnch || findBrnch != null) {
        return {
          ok: true,
          message: "Was found",
          findBrnch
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
      )
    }
  }

  async update(id: number, updateBranchDto: UpdateBranchDto) {
    try {
      const branch = await this.branchRepository.findOne({ where: { id, isActivated: true } });

      if (!branch) {
        return {
          ok: false,
          message: "Was not found",
          status: HttpStatus.NOT_FOUND
        }
      } else {
        branch.name = updateBranchDto.name;
        branch.address = updateBranchDto.address;
        branch.cellphone = updateBranchDto.cellphone;

        await this.branchRepository.save(branch);
        return {
          ok: true,
          message: 'Was updated',
          status: HttpStatus.OK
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

      const branch = await this.branchRepository.findOne({ where: { id, isActivated: true } });

      if (branch) {
        branch.isActivated = false;

        await this.branchRepository.save(branch);
        return {
          ok: true,
          message: 'Was deleted',
          status: HttpStatus.OK
        }
      } else {
        return {
          ok: false,
          message: 'Was not deleted',
          status: HttpStatus.NOT_FOUND
        }
      }

    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus());
    }
  }

  async pagination({ limit, page, name, address, cellphone}: SearchBranchDto) {
    try {
      const [branch, total] = await this.branchRepository.findAndCount({
        where: { 
            isActivated: true,
            name: Like(`%${name}%`),
            address: Like(`%${address}%`),
            cellphone: Like(`%${cellphone}%`),
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (branch.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          branch,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No Branches found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(`${error.message}`, error.getStatus())
    }
  }
}
