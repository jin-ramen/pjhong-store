import {createStorefrontApiClient} from '@shopify/storefront-api-client';

export const client = createStorefrontApiClient({
  storeDomain: 'http://pjhong-test.myshopify.com',
  apiVersion: '2026-04',
  publicAccessToken: 'af8da570d0dfa61b1629f5825d1baebd',
});