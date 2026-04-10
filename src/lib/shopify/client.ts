import {
  SHOPIFY_API_VERSION,
  shopifyShopResponseSchema,
  shopifyWebhookResponseSchema,
  shopifyWebhookListResponseSchema,
  ShopifyApiError,
} from "./types";
import type { ShopifyShop, ShopifyWebhook } from "./types";

interface ShopifyClientConfig {
  shopDomain: string;
  accessToken: string;
}

interface RegisterWebhookParams {
  topic: string;
  address: string;
}

export function createShopifyClient(config: ShopifyClientConfig) {
  const { shopDomain, accessToken } = config;
  const baseUrl = `https://${shopDomain}/admin/api/${SHOPIFY_API_VERSION}`;

  async function request(
    method: string,
    path: string,
    body?: Record<string, unknown>
  ): Promise<Response> {
    const url = `${baseUrl}${path}`;
    const response = await fetch(url, {
      method,
      headers: {
        "X-Shopify-Access-Token": accessToken,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (response.status === 401) {
      throw new ShopifyApiError(
        "Invalid or expired access token",
        401,
        shopDomain
      );
    }

    if (response.status === 404) {
      throw new ShopifyApiError(
        "Resource not found",
        404,
        shopDomain
      );
    }

    if (response.status === 429) {
      throw new ShopifyApiError(
        "Rate limited by Shopify API",
        429,
        shopDomain
      );
    }

    if (!response.ok) {
      const text = await response.text().catch(() => "Unknown error");
      throw new ShopifyApiError(
        `Shopify API error: ${response.status} — ${text}`,
        response.status,
        shopDomain
      );
    }

    return response;
  }

  async function getShop(): Promise<ShopifyShop> {
    const response = await request("GET", "/shop.json");
    const json: unknown = await response.json();
    const parsed = shopifyShopResponseSchema.parse(json);
    return parsed.shop;
  }

  async function verifyToken(): Promise<boolean> {
    try {
      await getShop();
      return true;
    } catch (err) {
      if (err instanceof ShopifyApiError && err.statusCode === 401) {
        return false;
      }
      throw err;
    }
  }

  async function registerWebhook(
    params: RegisterWebhookParams
  ): Promise<ShopifyWebhook> {
    const response = await request("POST", "/webhooks.json", {
      webhook: {
        topic: params.topic,
        address: params.address,
        format: "json",
      },
    });
    const json: unknown = await response.json();
    const parsed = shopifyWebhookResponseSchema.parse(json);
    return parsed.webhook;
  }

  async function unregisterWebhook(webhookId: string): Promise<void> {
    await request("DELETE", `/webhooks/${webhookId}.json`);
  }

  async function listWebhooks(): Promise<ShopifyWebhook[]> {
    const response = await request("GET", "/webhooks.json");
    const json: unknown = await response.json();
    const parsed = shopifyWebhookListResponseSchema.parse(json);
    return parsed.webhooks;
  }

  return {
    getShop,
    verifyToken,
    registerWebhook,
    unregisterWebhook,
    listWebhooks,
  };
}

export type ShopifyClient = ReturnType<typeof createShopifyClient>;
