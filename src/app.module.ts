import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductApiModule } from './product/use-cases/product.api.module';
import { UploadModule } from './upload/upload.module';
import { DocumentationModule } from './documentation/documentation.module';
import { BrandingApiModule } from './branding/use-cases/branding.api.module';
import { TooltipApiModule } from './tooltip/use-cases/tooltip.api.module';

@Module({
  imports: [
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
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
