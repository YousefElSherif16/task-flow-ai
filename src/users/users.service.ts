import { Body, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private repo: Repository<User>) { }

    create(@Body() body: CreateUserDto) {
        const user = this.repo.create(body);
        return this.repo.save(user);
    }

    async findOne(id: number) {
        const user = await this.repo.findOneBy({ id });
        if (user === null) {
            throw new NotFoundException('no users found');
        }
        return user;
    }

    async findByEmail(email: string) {
        const user = await this.repo.findOneBy({ email });
        if (user === null) {
            throw new NotFoundException('no users found');
        }
        return user;
    }

    async update(id: number, attrs: Partial<User>) {
        const user = await this.repo.findOneBy({ id });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        Object.assign(user, attrs)
        return this.repo.save(user);
    }

    async remove(id: number) {
        const user = await this.repo.findOneBy({ id });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return this.repo.remove(user);
    }

}
