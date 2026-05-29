import { createLazyFileRoute } from '@tanstack/react-router';
import { SuggestedProductsPage } from '@features/suggested-products/pages/suggested-products';

export const Route = createLazyFileRoute('/_private/suggested-products/')({
  component: SuggestedProductsPage
});
