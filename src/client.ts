import { ClientConfig, RouteResponse, ExecuteResponse, ExecuteParams, QuoteParams, ProviderInfo } from './types';
import { validateConfig, buildHeaders, handleResponse } from './utils';

export class CLVRBRIDGE {
  private apiKey: string;
  private apiUrl: string;
  private timeout: number;

  constructor(config: ClientConfig) {
    validateConfig(config);
    this.apiKey = config.apiKey;
    this.apiUrl = config.apiUrl || 'https://clvrbridge.onrender.com';
    this.timeout = config.timeout || 20000;
  }

  /**
   * Route a trade — compare 21 providers and get the best price.
   * 
   * @example
   * // Buy $500 BTC
   * const quote = await clvrbridge.route({
   *   type: 'BUY',
   *   fiatCurrency: 'USD',
   *   fiatAmount: 500,
   *   cryptoCurrency: 'BTC',
   *   walletAddress: '0x...'
   * });
   */
  async route(params: QuoteParams): Promise<RouteResponse> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(`${this.apiUrl}/api/quote`, {
        method: 'POST',
        headers: buildHeaders(this.apiKey),
        body: JSON.stringify({
          ...params,
          country: params.country || 'US',
          walletAddress: params.walletAddress || '0x0000000000000000000000000000000000000000',
        }),
        signal: controller.signal,
      });

      return await handleResponse<RouteResponse>(response);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * Execute a trade using the best quote from route().
   * 
   * @example
   * const order = await clvrbridge.execute({
   *   provider: quote.bestQuote.provider,
   *   quote: quote.bestQuote,
   *   walletAddress: '0x...'
   * });
   */
  async execute(params: ExecuteParams): Promise<ExecuteResponse> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(`${this.apiUrl}/api/execute`, {
        method: 'POST',
        headers: buildHeaders(this.apiKey),
        body: JSON.stringify(params),
        signal: controller.signal,
      });

      return await handleResponse<ExecuteResponse>(response);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * Buy crypto with fiat — convenience wrapper around route().
   */
  async buy(params: {
    fiatCurrency: string;
    fiatAmount: number;
    cryptoCurrency: string;
    walletAddress?: string;
    country?: string;
  }): Promise<RouteResponse> {
    return this.route({
      type: 'BUY',
      ...params,
    });
  }

  /**
   * Sell crypto for fiat — convenience wrapper around route().
   */
  async sell(params: {
    cryptoCurrency: string;
    cryptoAmount: number;
    fiatCurrency: string;
    walletAddress?: string;
    country?: string;
  }): Promise<RouteResponse> {
    return this.route({
      type: 'SELL',
      ...params,
    });
  }

  /**
   * Swap crypto for crypto — convenience wrapper around route().
   */
  async swap(params: {
    fromAsset: string;
    toAsset: string;
    fromAmount: number;
    network?: string;
    walletAddress?: string;
  }): Promise<RouteResponse> {
    return this.route({
      type: 'SWAP',
      ...params,
    });
  }

  /**
   * Get the list of connected providers and their capabilities.
   */
  async getProviders(): Promise<Record<string, ProviderInfo>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(`${this.apiUrl}/api/providers`, {
        method: 'GET',
        headers: buildHeaders(this.apiKey),
        signal: controller.signal,
      });

      const data = await handleResponse<{ providers: Record<string, ProviderInfo> }>(response);
      return data.providers;
    } finally {
      clearTimeout(timeoutId);
    }
  }
}