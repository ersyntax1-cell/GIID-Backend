import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ProductApiModule } from './product/use-cases/product.api.module';
import { RedisModule } from './redis/redis.module';
import { UserModule } from './user/user.module';
import { UploadModule } from './upload/upload.module';
import { DocumentationModule } from './documentation/documentation.module';
import { BrandingApiModule } from './branding/use-cases/branding.api.module';
import { TooltipApiModule } from './tooltip/use-cases/tooltip.api.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    RedisModule,
    AuthModule,
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGO_URI'),
      }),
    }),
    UserModule,
    ProductApiModule,
    TooltipApiModule,
    UploadModule,
    DocumentationModule,
    BrandingApiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
