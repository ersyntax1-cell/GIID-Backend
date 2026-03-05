import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId } from 'class-validator';
import { Types } from 'mongoose';
import { BrandingDto } from './branding.dto';

export class CreateBrandingDto extends BrandingDto {
  @ApiProperty({ description: 'MongoDB ObjectId of the product', example: '507f1f77bcf86cd799439011' })
  @IsMongoId()
  productId: Types.ObjectId;
}