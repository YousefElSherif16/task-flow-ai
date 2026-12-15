import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update.user.dto';

@Controller('users')
export class UsersController {
    constructor(private userService: UsersService) { }

    @Post()
    createUser(@Body() body: CreateUserDto) {
        return this.userService.create(body);
    }

    @Get('/:id')
    findOneUser(id: string) {
        return this.userService.findOne(parseInt(id));
    }

    @Get('/:email')
    findUserByEmail(email: string) {
        return this.userService.findByEmail(email);
    }

    @Patch('/:id')
    updateUser(id: string, @Body() body: UpdateUserDto) {
        return this.userService.update(parseInt(id), body);
    }

    @Delete('/:id')
    deleteUser(id: string) {
        return this.userService.remove(parseInt(id));
    }
}
