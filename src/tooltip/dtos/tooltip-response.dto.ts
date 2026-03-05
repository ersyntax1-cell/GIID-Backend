import { ApiProperty } from '@nestjs/swagger';

export class TooltipMessageResponseDto {
  @ApiProperty({ description: 'Success message', example: 'Tooltip created successfully' })
  message: string;

  @ApiProperty({ description: 'MongoDB ObjectId of the created or updated tooltip' })
  tooltipId: string;
}
