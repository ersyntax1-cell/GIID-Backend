import {
    ApiProperty,
    ApiPropertyOptional
} from '@nestjs/swagger';

export class ProductMessageResponseDto {
    @ApiProperty({ description: 'Success message', example: 'Product created successfully' })
    message: string;

    @ApiPropertyOptional({ description: 'MongoDB ObjectId of the product (on create)' })
    productId?: string;
}