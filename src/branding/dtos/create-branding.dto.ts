import { IsMongoId } from 'class-validator';
import { BrandingDto } from './branding.dto';

export class CreateBrandingDto extends BrandingDto {
  @IsMongoId()
  productId: string;
}