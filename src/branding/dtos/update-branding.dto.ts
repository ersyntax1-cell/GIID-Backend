import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsMongoId, IsOptional } from 'class-validator';
import { Types } from 'mongoose';
import { BrandingDto } from './branding.dto';

export class UpdateBrandingDto extends BrandingDto {
  @ApiPropertyOptional({ description: 'MongoDB ObjectId of the product', example: '507f1f77bcf86cd799439011' })
  @IsOptional()
  @IsMongoId()
  productId?: Types.ObjectId;
}