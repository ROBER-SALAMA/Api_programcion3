import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { Like, Repository } from 'typeorm';
import { CustomHttpException } from 'src/common/middlewares/customHttpException';
import { SearchEmployeeDto } from './dto/search-employee.dto';
import { Branch } from 'src/branch/entities/branch.entity';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class EmployeeService {

  constructor(
    @InjectRepository(Employee) private readonly employeeRepository: Repository<Employee>,
    @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>,
    @InjectRepository(User) private readonly userRepository: Repository<User>
  ) { }

  // ESTA WEA NO CREA, ASI QUE FALTA ARREGLARLO XD (create method)

  async create(createEmployeeDto: CreateEmployeeDto) {
    try {

      const branch = await this.branchRepository.findOne({ where: { id: createEmployeeDto.branchId, isActivated: true } });

      if (!branch || branch == undefined) {
        return {
          ok: false,
          message: 'Branch was not found',
          status: HttpStatus.NOT_FOUND
        }
      }


      const employee = new Employee()
      employee.name = createEmployeeDto.name;
      employee.lastName = createEmployeeDto.lastName;
      employee.code = createEmployeeDto.code;
      employee.branch = branch;

      await this.employeeRepository.save(employee);
      return {
        ok: true,
        message: 'Was created',
        status: HttpStatus.CREATED
      }

    } catch (error) {
      console.log(error)
      throw new CustomHttpException(
        `${error.message}`
      )
    }
  }

  async findAll() {
    try {
      const employees = await this.employeeRepository.find({
        where: { isActivated: true },
        relations: { branch: true }
      });
      if (employees.length > 0 ) {
        return {
          ok: true,
          message: "Was found",
          status: HttpStatus.FOUND,
          employees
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
      const findEmployee = await this.employeeRepository.findOne({ where: { id } });
      if (!findEmployee || findEmployee == null) {
        throw new CustomHttpException(
          'Employee not found',
          HttpStatus.NOT_FOUND
        );
      } else {
        return {
          ok: true,
          message: 'Was found',
          status: HttpStatus.FOUND,
          object: findEmployee
        }
      }
    } catch (error) {
      throw new CustomHttpException(
        `${error.message}`,
        error.getStatus()
      )
    }
  }

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    try {

      const findEmployee = await this.employeeRepository.findOne({ where: { id, isActivated: true } })
      const branch = await this.branchRepository.findOne({ where: { id: updateEmployeeDto.branchId, isActivated: true } });


      if (branch == null || branch == undefined) {
        return {
          ok: false,
          message: 'Was not found',
          status: HttpStatus.NOT_FOUND
        }
      }

      if (!findEmployee || findEmployee == null) {
        throw new CustomHttpException(
          'Employee not found',
          HttpStatus.NOT_FOUND
        )
      } else {
        findEmployee.name = updateEmployeeDto.name;
        findEmployee.lastName = updateEmployeeDto.lastName;
        findEmployee.code = updateEmployeeDto.code;
        findEmployee.branch = branch;

        await this.employeeRepository.save(findEmployee);
        return {
          ok: true,
          message: 'Was Updated',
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
      const findEmployee = await this.employeeRepository.findOne({ where: { id, isActivated: true } });

      if (!findEmployee || findEmployee == null) {
        throw new CustomHttpException(
          'Employee not found',
          HttpStatus.NOT_FOUND
        )
      } else {
        findEmployee.isActivated = false;
        await this.employeeRepository.save(findEmployee);

        return {
          ok: true,
          message: 'Was deleted',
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

  async pagination({ limit, page, name, lastName, branch }: SearchEmployeeDto) {
    try {
      const [employee, total] = await this.employeeRepository.findAndCount({
        relations: { branch: true },
        where: {
          isActivated: true,
          name: Like(`%${name}%`),
          lastName: Like(`%${lastName}%`),
          branch: Like(`%${branch}%`)
        },
        skip: (page - 1) * limit,
        take: limit,
      })

      if (employee.length > 0) {
        let totalPag: number = total / limit
        if (totalPag % 1 !== 0) {
          totalPag = Math.trunc(totalPag) + 1
        }
        let nextPag: number = page >= totalPag ? page : Number(page) + 1
        let prevPag: number = page <= 1 ? page : page - 1
        return {
          ok: true,
          employee,
          total,
          totalPag,
          currentPag: Number(page),
          nextPag,
          prevPag,
          status: HttpStatus.OK,
        }
      }
      throw new CustomHttpException('No Employees found', HttpStatus.NOT_FOUND)
    } catch (error) {
      throw new CustomHttpException(`${error.message}`)
    }
  }
}
