import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from './users.service';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';
import { UpdateUserDto } from './dtos/update.user.dto';

interface IUSER {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

const scrypt = promisify(_scrypt);

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService) { }

    async signup(body: IUSER) {
        const user = await this.usersService.findByEmail(body.email);
        if (user) {
            throw new BadRequestException('email already exists!')
        }

        const newUser = await this.usersService.create({ ...body, password: await this.hashPassword(body.password) });
        return newUser;
    }

    async update(id: number, attrs: UpdateUserDto) {
        if (attrs.password) {
            attrs = { ...attrs, password: await this.hashPassword(attrs.password) };
        }
        return this.usersService.update(id, attrs);
    }

    private async hashPassword(password: string) {
        const salt = randomBytes(8).toString('hex');
        const hash = (await scrypt(password, salt, 32)) as Buffer;
        return salt + '.' + hash.toString('hex');
    }

    async signin(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            throw new BadRequestException('user not found!');
        }

        const [salt, storedHash] = user.password.split('.');

        const hash = (await scrypt(password, salt, 32)) as Buffer;

        if (storedHash !== hash.toString('hex')) {
            throw new BadRequestException('invalid password!');
        }

        return user;
    }
}
