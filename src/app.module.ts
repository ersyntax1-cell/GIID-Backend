import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductApiModule } from './product/facades/product.api.module';
import { TooltipModule } from './tooltip/tooltip.module';
import { UploadModule } from './upload/upload.module';
import { DocumentationModule } from './documentation/documentation.module';
import { BrandingModule } from './branding/branding.module';
import { BrandingApiModule } from './branding/facades/branding.api.module';
import { TooltipApiModule } from './tooltip/facades/tooltip.api.module';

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
    TooltipModule,
    TooltipApiModule,
    UploadModule,
    DocumentationModule,
    BrandingModule,
    BrandingApiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
