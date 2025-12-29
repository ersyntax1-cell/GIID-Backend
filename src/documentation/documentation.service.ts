import { Injectable } from '@nestjs/common';

@Injectable()
export class DocumentationService {
  generateScript(productId: string) {
    return `
      async function tooltipGetter() {
        try {
          const res = await fetch('http://localhost:3000/tooltip/${productId}');
          if (res.ok) {
            const data = await res.json()
            return data;
          }
        } catch (error) {
          console.error(error);
        }
      }

      window.tooltipGetter = tooltipGetter;
    `;
  }
}
