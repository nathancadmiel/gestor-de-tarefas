import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from '../config/database.config';

@Module({
  imports: [TypeOrmModule.forRoot(config),UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
