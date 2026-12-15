import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { UsersController } from './users/users.controller';
import { ProjectsController } from './projects/projects.controller';
import { ProjectsModule } from './projects/projects.module';
import { TasksController } from './tasks/tasks.controller';
import { TasksModule } from './tasks/tasks.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/users.entity';

@Module({
  imports: [TypeOrmModule.forRoot(
    {
      type: 'better-sqlite3',
      database: 'db.sqlite',
      entities: [User],
      synchronize: true,
    }
  ), UsersModule, TasksModule, ProjectsModule],
  controllers: [AppController, UsersController, ProjectsController, TasksController],
  providers: [AppService],
})
export class AppModule { }
