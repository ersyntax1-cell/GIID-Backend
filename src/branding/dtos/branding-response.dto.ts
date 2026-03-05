import { ApiProperty } from '@nestjs/swagger';

export class BrandingMessageResponseDto {
  @ApiProperty({ example: 'Branding updated successfully' })
  message: string;

  @ApiProperty({ description: 'MongoDB ObjectId of the branding' })
  brandingId: string;
}
