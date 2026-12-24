import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Session, UseGuards } from '@nestjs/common';
import { SigninDto } from './dtos/signin.dto';
import { AuthGuard } from '../guards/auth.guard';
import { UsersService } from './users.service';
import { Serialize } from '../interceptors/serialize.interceptor';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { UserDto } from './dtos/user.dto';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { User } from './users.entity';

@Controller('users')
@Serialize(UserDto)
export class UsersController {
    constructor(private userService: UsersService, private authService: AuthService) { }

    @UseGuards(AuthGuard)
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
    async signin(@Body() body: SigninDto, @Session() session: any) {
        const { email, password } = body;
        const user = await this.authService.signin(email, password);
        session.userId = user.id;
        return user;
    }

    @UseGuards(AuthGuard)
    @Post('/signout')
    async signout(@Session() session: any) {
        session.userId = null;
    }

    @UseGuards(AuthGuard)
    @Get('/:id')
    findOneUser(@Param('id', ParseIntPipe) id: number) {
        return this.userService.findOne(id);
    }

    @UseGuards(AuthGuard)
    @Get()
    findUserByEmail(@Query('email') email: string) {
        return this.userService.findByEmail(email);
    }

    @UseGuards(AuthGuard)
    @Patch('/:id')
    updateUser(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateUserDto) {
        return this.authService.update(id, body);
    }

    @UseGuards(AuthGuard)
    @Delete('/:id')
    deleteUser(@Param('id', ParseIntPipe) id: number) {
        return this.userService.remove(id);
    }
}
