import { IsMongoId } from 'class-validator';
import { BrandingDto } from './branding.dto';
import { Types } from 'mongoose';

export class CreateBrandingDto extends BrandingDto {
  @IsMongoId()
  productId: Types.ObjectId;
}