import {
  ApiProperty,
  ApiPropertyOptional
} from '@nestjs/swagger';

export class ProductByHostResponseDto {
  @ApiProperty({ example: 'Product retrieved successfully' })
  message: string;

  @ApiProperty({ description: 'MongoDB ObjectId of the product' })
  productId: string;

  @ApiPropertyOptional({ description: 'Branding data (populate)' })
  branding?: unknown;
}
