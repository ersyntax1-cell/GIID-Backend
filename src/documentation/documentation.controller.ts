import {
    Controller,
    Get,
    Param,
    Res
} from '@nestjs/common';
import type { Response } from 'express';

@Controller('documentation')
export class DocumentationController {
    @Get(':productId/tooltip.js')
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