export type TradeType = 'BUY' | 'SELL' | 'SWAP';
export type ExecutionType = 'EXCHANGE' | 'REDIRECT' | 'CALLDATA' | 'DIRECT';
export interface QuoteParams {
    type: TradeType;
    fiatCurrency?: string;
    fiatAmount?: number;
    cryptoCurrency?: string;
    cryptoAmount?: number;
    fromAsset?: string;
    toAsset?: string;
    fromAmount?: number;
    network?: string;
    walletAddress?: string;
    country?: string;
}
export interface Quote {
    provider: string;
    type: TradeType;
    priority: number;
    fromAmount: number;
    fromCurrency: string;
    toAmount: number;
    toCurrency: string;
    fee: number;
    estimatedTimeMs: number;
    successRate: number;
    executionType: ExecutionType;
}
export interface ExecutionData {
    redirectUrl?: string;
    offerId?: string;
    symbol?: string;
    side?: string;
    amount?: number;
    price?: number;
    chainId?: number;
    fromToken?: string;
    toToken?: string;
    transaction?: {
        to: string;
        data: string;
        value: string;
        gasLimit: string;
        chainId: number;
    };
    pathId?: string;
    priceRoute?: any;
}
export interface BestQuote extends Quote {
    executionData: ExecutionData;
}
export interface RouteResponse {
    requestId: string;
    timestamp: number;
    responseTimeMs: number;
    type: TradeType;
    status: 'SUCCESS' | 'PARTIAL_SUCCESS' | 'FAILED';
    totalQuotes: number;
    providersResponded: string[];
    providerErrors?: {
        provider: string;
        error: string;
    }[];
    quotes: Quote[];
    bestQuote: BestQuote;
    message: string;
    params: Record<string, unknown>;
}
export interface ExecuteParams {
    provider: string;
    side?: string;
    symbol?: string;
    amount?: string;
    route?: any;
    quote?: {
        executionData: ExecutionData;
    };
    walletAddress?: string;
    redirectUrl?: string;
}
export interface ExecuteResponse {
    success: boolean;
    provider: string;
    executionType?: ExecutionType;
    orderId?: string;
    redirectUrl?: string;
    transaction?: {
        to: string;
        data: string;
        value: string;
        gasLimit: string;
        chainId: number;
    };
    message: string;
}
export interface ProviderInfo {
    capabilities: string[];
    coverage: string;
}
export interface ClientConfig {
    apiKey: string;
    apiUrl?: string;
    timeout?: number;
}
