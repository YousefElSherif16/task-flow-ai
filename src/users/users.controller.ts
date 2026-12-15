import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';

@Controller('users')
export class UsersController {
    constructor(private userService: UsersService) { }

    @Post()
    create(@Body() body: CreateUserDto) {
        return this.userService.create(body);
    }

    @Get('/:id')
    findOne(id: number) {
        return this.userService.findOne(id);
    }

    @Get('/:email')
    findByEmail(email: string) {
        return this.userService.findByEmail(email);
    }
}
