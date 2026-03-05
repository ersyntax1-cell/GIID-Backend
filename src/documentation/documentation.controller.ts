import {
    Controller,
    Get,
    Param,
    Res
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';

@ApiTags('Documentation')
@Controller('documentation')
export class DocumentationController {
    @Get(':productId/tooltip.js')
    @ApiOperation({ summary: 'Get tooltip loader script for a product' })
    @ApiParam({
        name: 'productId',
        description: 'MongoDB ObjectId of the product',
        schema: { type: 'string', example: '507f1f77bcf86cd799439011' },
    })
    @ApiResponse({ status: 200, description: 'JavaScript file that defines window.tooltipGetter' })
    getTooltipJs(@Param('productId') productId: string, @Res() res: Response) {
        const js = `
        async function tooltipGetter() {
          try {
            const res = await fetch('http://localhost:3000/tooltip/${productId}');
            if (!res.ok) return [];
            const data = await res.json();
            return Array.isArray(data) ? data : [];
          } catch (e) {
            console.error(e);
            return [];
          }
        }
    
        window.tooltipGetter = tooltipGetter;
      `;

        res.type('application/javascript');
        res.send(js);
    }
}