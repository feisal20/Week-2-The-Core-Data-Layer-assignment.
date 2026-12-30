import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { CommunitiesModule } from './communities/communities.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/umoja-community',
    ),
    UsersModule,
    CommunitiesModule,
  ],
})
export class AppModule {}
