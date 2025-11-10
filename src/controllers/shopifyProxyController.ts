import { Request, Response } from 'express';
import axios from 'axios';
import 'dotenv/config';

/**
 * Controller to proxy GraphQL requests from client to Shopify Admin API
 */
export const proxyAdminGraphQL = async (req: Request, res: Response) => {
  try {
    const { query, variables, operationName } = req.body;
    const apiVersion = req.params.version || process.env.SHOPIFY_API_VERSION || '2024-10';

    // Validate request body
    if (!query) {
      return res.status(400).json({
        error: 'GraphQL query is required'
      });
    }

    // Get Shopify credentials from environment variables
    const shopifyStoreUrl = process.env.SHOPIFY_STORE_URL;
    const shopifyAccessToken = process.env.SHOPIFY_ACCESS_TOKEN;

    if (!shopifyStoreUrl || !shopifyAccessToken) {
      return res.status(500).json({
        error: 'Shopify Admin API credentials not configured'
      });
    }

    // Create Shopify Admin GraphQL endpoint - exact same URL structure
    const shopifyGraphQLEndpoint = `${shopifyStoreUrl}/admin/api/${apiVersion}/graphql.json`;

    // Forward request to Shopify Admin API
    const shopifyResponse = await axios.post(
      shopifyGraphQLEndpoint,
      {
        query,
        variables: variables || {},
        operationName: operationName || null
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': shopifyAccessToken
        }
      }
    );

    // Return response from Shopify to client
    return res.status(shopifyResponse.status).json(shopifyResponse.data);

  } catch (error) {
    console.error('Shopify Admin GraphQL Proxy Error:', error);
    
    // If there's a response from Shopify (API error)
    if (axios.isAxiosError(error) && error.response) {
      return res.status(error.response.status).json({
        error: error.response.data || 'Error from Shopify Admin API',
        details: error.message
      });
    }
    
    // Connection error or other errors
    return res.status(500).json({
      error: 'Internal server error while proxying to Shopify Admin API',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Controller to proxy GraphQL requests from client to Shopify Storefront API
 */
export const proxyStorefrontGraphQL = async (req: Request, res: Response) => {
  try {
    const { query, variables, operationName } = req.body;
    const apiVersion = req.params.version || process.env.SHOPIFY_API_VERSION || '2024-10';

    // Validate request body
    if (!query) {
      return res.status(400).json({
        error: 'GraphQL query is required'
      });
    }

    // Get Shopify credentials from environment variables
    const shopifyStoreUrl = process.env.SHOPIFY_STORE_URL;
    const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

    if (!shopifyStoreUrl || !storefrontAccessToken) {
      return res.status(500).json({
        error: 'Shopify Storefront API credentials not configured'
      });
    }

    // Create Shopify Storefront GraphQL endpoint - exact same URL structure
    const shopifyGraphQLEndpoint = `${shopifyStoreUrl}/api/${apiVersion}/graphql.json`;

    // Forward request to Shopify Storefront API
    const shopifyResponse = await axios.post(
      shopifyGraphQLEndpoint,
      {
        query,
        variables: variables || {},
        operationName: operationName || null
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': storefrontAccessToken
        }
      }
    );

    // Return response from Shopify to client
    return res.status(shopifyResponse.status).json(shopifyResponse.data);

  } catch (error) {
    console.error('Shopify Storefront GraphQL Proxy Error:', error);
    
    // If there's a response from Shopify (API error)
    if (axios.isAxiosError(error) && error.response) {
      return res.status(error.response.status).json({
        error: error.response.data || 'Error from Shopify Storefront API',
        details: error.message
      });
    }
    
    // Connection error or other errors
    return res.status(500).json({
      error: 'Internal server error while proxying to Shopify Storefront API',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
