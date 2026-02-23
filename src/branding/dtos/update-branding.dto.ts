import {
  IsMongoId,
  IsOptional,
} from 'class-validator';

import { BrandingDto } from './branding.dto';

export class UpdateBrandingDto extends BrandingDto {
  @IsOptional()
  @IsMongoId()
  productId?: string;
}