import { tooltipGetter } from './tooltip.js';

const url = new URL(import.meta.url);
const productId = url.searchParams.get('productId');

if (productId) {
  window.tooltipGetter = () => tooltipGetter(productId);
}
