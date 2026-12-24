import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from './users.service';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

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

        const salt = randomBytes(8).toString('hex');

        const hash = (await scrypt(body.password, salt, 32)) as Buffer;

        const result = salt + '.' + hash.toString('hex');

        const newUser = await this.usersService.create({ ...body, password: result });
        return newUser;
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
