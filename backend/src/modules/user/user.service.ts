import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    await this.emailExists(createUserDto.email);

    const salt = await bcrypt.genSalt();
    const hash = await bcrypt.hash(createUserDto.password, salt);

    createUserDto.password = hash;

    const user = await this.userRepository.save(createUserDto);
    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }

  async findAll() {
    return await this.userRepository.find({
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
      },
    });
  }

  async findOne(id: number) {
    try {
      return await this.userRepository.findOneByOrFail({ id });
    } catch (error) {
      throw new NotFoundException('Usuário não encontrado.');
    }
  }


  async findByEmail(email: string) {
  return await this.userRepository.findOne({
    where: { email },
    select: {
      id: true,
      email: true,
      password: true,
    },
  });
}


  async update(id: number, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    if (!updateUserDto || Object.keys(updateUserDto).length === 0) {
      throw new BadRequestException('Email já existe.');
    }

    if (updateUserDto.password) {
      const salt = await bcrypt.genSalt();
      const hash = await bcrypt.hash(updateUserDto.password, salt);

      updateUserDto.password = hash;
      
    }

    return await this.userRepository.update(id, updateUserDto);
  }

  async remove(id: number) {
    await this.findOne(id);

    return await this.userRepository.delete(id);
  }

  async emailExists(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });

    if (user) {
      throw new BadRequestException('Email já existe!');
    }
  }
}