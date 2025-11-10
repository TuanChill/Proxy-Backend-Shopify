import { Router } from 'express';
import { proxyAdminGraphQL, proxyStorefrontGraphQL } from '../controllers/shopifyProxyController';

const router = Router();

/**
 * POST /admin/api/:version/graphql.json
 * Shopify Admin API - exact same URL structure as Shopify
 * Example: POST /admin/api/2025-10/graphql.json
 */
router.post('/admin/api/:version/graphql.json', proxyAdminGraphQL);

/**
 * POST /api/:version/graphql.json
 * Shopify Storefront API - exact same URL structure as Shopify
 * Example: POST /api/2025-10/graphql.json
 */
router.post('/api/:version/graphql.json', proxyStorefrontGraphQL);

export default router;
