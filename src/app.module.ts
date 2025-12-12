import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProjectsModule } from './projects/projects.module';
import { IssuesModule } from './issues/issues.module';
import { ActivityModule } from './activity/activity.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jira-clone',
    ),
    UsersModule,
    AuthModule,
    ProjectsModule,
    IssuesModule,
    ActivityModule,
  ],
})
export class AppModule {}
