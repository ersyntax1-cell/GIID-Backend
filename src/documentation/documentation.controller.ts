import {
    Controller,
    Get,
    Header,
    Param
} from '@nestjs/common';
import { DocumentationService } from './documentation.service';

@Controller('documentation')
export class DocumentationController {
    constructor(
        private readonly documentationService: DocumentationService
    ) { }

    @Get(":productId/tooltip.js")
    @Header('Content-Type', 'application/javascript')
    generate(@Param('productId') id: string) {
        return this.documentationService.generateScript(id);
    }
}
