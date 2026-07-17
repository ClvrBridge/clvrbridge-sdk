import { ClientConfig, RouteResponse, ExecuteResponse, ExecuteParams, QuoteParams, ProviderInfo } from './types';
export declare class CLVRBRIDGE {
    private apiKey;
    private apiUrl;
    private timeout;
    constructor(config: ClientConfig);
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
    route(params: QuoteParams): Promise<RouteResponse>;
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
    execute(params: ExecuteParams): Promise<ExecuteResponse>;
    /**
     * Buy crypto with fiat — convenience wrapper around route().
     */
    buy(params: {
        fiatCurrency: string;
        fiatAmount: number;
        cryptoCurrency: string;
        walletAddress?: string;
        country?: string;
    }): Promise<RouteResponse>;
    /**
     * Sell crypto for fiat — convenience wrapper around route().
     */
    sell(params: {
        cryptoCurrency: string;
        cryptoAmount: number;
        fiatCurrency: string;
        walletAddress?: string;
        country?: string;
    }): Promise<RouteResponse>;
    /**
     * Swap crypto for crypto — convenience wrapper around route().
     */
    swap(params: {
        fromAsset: string;
        toAsset: string;
        fromAmount: number;
        network?: string;
        walletAddress?: string;
    }): Promise<RouteResponse>;
    /**
     * Get the list of connected providers and their capabilities.
     */
    getProviders(): Promise<Record<string, ProviderInfo>>;
}
