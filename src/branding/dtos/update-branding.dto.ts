import {
  IsMongoId,
  IsOptional,
} from 'class-validator';

import { BrandingDto } from './branding.dto';
import { Types } from 'mongoose';

export class UpdateBrandingDto extends BrandingDto {
  @IsOptional()
  @IsMongoId()
  productId?: Types.ObjectId;
}