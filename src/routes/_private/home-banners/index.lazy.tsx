import { createLazyFileRoute } from '@tanstack/react-router';
import { HomeBannersPage } from '@features/home-banners/pages/home-banners';

export const Route = createLazyFileRoute('/_private/home-banners/')({
  component: HomeBannersPage
});
