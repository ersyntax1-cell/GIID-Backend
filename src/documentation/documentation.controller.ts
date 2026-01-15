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
        res.redirect(`/static/js-file/tooltip.bootstrap.js?productId=${productId}`);
    }
}