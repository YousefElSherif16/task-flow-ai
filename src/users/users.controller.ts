import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Session } from '@nestjs/common';
import { UsersService } from './users.service';
import { Serialize } from '../interceptors/serialize.interceptor';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update.user.dto';
import { UserDto } from './dtos/user.dto';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { User } from './users.entity';

@Controller('users')
@Serialize(UserDto)
export class UsersController {
    constructor(private userService: UsersService, private authService: AuthService) { }

    @Get('/current')
    async getCurrentUser(@CurrentUser() currentUser: User) {
        return currentUser;
    }

    @Post('/auth/signup')
    async createUser(@Body() body: CreateUserDto) {
        const user = await this.authService.signup(body);
        return user;
    }

    @Post('/auth/signin')
    async signin(@Body() body: CreateUserDto, @Session() session: any) {
        const { email, password } = body;
        const user = await this.authService.signin(email, password);
        session.userId = user.id;
        return user;
    }

    @Post('/signout')
    async signout(@Session() session: any) {
        session.userId = null;
    }

    @Get('/:id')
    findOneUser(@Param('id') id: string) {
        return this.userService.findOne(parseInt(id));
    }

    @Get()
    findUserByEmail(@Query('email') email: string) {
        return this.userService.findByEmail(email);
    }

    @Patch('/:id')
    updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
        return this.userService.update(parseInt(id), body);
    }

    @Delete('/:id')
    deleteUser(@Param('id') id: string) {
        return this.userService.remove(parseInt(id));
    }
}
