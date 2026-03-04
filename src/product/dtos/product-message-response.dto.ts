import {
    ApiProperty,
    ApiPropertyOptional
} from '@nestjs/swagger';

export class ProductMessageResponseDto {
    @ApiProperty({ example: 'Product created successfully' })
    message: string;

    @ApiPropertyOptional({ description: 'MongoDB ObjectId' })
    productId?: string;
}