import { Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { UserService } from './users.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from './Mongo/users.schema';
import { JwtModule } from '@nestjs/jwt';
import { ContaModule } from 'src/Conta/conta.module';

@Module({
  imports: [MongooseModule.forFeature([{name: 'users', schema: UserSchema}]), JwtModule, ContaModule],
  controllers: [UserController],
  providers: [UserService],
  exports:[UserService]
})
export class UserModule {}
