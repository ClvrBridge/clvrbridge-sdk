"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLVRBRIDGE = void 0;
const utils_1 = require("./utils");
class CLVRBRIDGE {
    constructor(config) {
        (0, utils_1.validateConfig)(config);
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
    async route(params) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);
        try {
            const response = await fetch(`${this.apiUrl}/api/quote`, {
                method: 'POST',
                headers: (0, utils_1.buildHeaders)(this.apiKey),
                body: JSON.stringify({
                    ...params,
                    country: params.country || 'US',
                    walletAddress: params.walletAddress || '0x0000000000000000000000000000000000000000',
                }),
                signal: controller.signal,
            });
            return await (0, utils_1.handleResponse)(response);
        }
        finally {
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
    async execute(params) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);
        try {
            const response = await fetch(`${this.apiUrl}/api/execute`, {
                method: 'POST',
                headers: (0, utils_1.buildHeaders)(this.apiKey),
                body: JSON.stringify(params),
                signal: controller.signal,
            });
            return await (0, utils_1.handleResponse)(response);
        }
        finally {
            clearTimeout(timeoutId);
        }
    }
    /**
     * Buy crypto with fiat — convenience wrapper around route().
     */
    async buy(params) {
        return this.route({
            type: 'BUY',
            ...params,
        });
    }
    /**
     * Sell crypto for fiat — convenience wrapper around route().
     */
    async sell(params) {
        return this.route({
            type: 'SELL',
            ...params,
        });
    }
    /**
     * Swap crypto for crypto — convenience wrapper around route().
     */
    async swap(params) {
        return this.route({
            type: 'SWAP',
            ...params,
        });
    }
    /**
     * Get the list of connected providers and their capabilities.
     */
    async getProviders() {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);
        try {
            const response = await fetch(`${this.apiUrl}/api/providers`, {
                method: 'GET',
                headers: (0, utils_1.buildHeaders)(this.apiKey),
                signal: controller.signal,
            });
            const data = await (0, utils_1.handleResponse)(response);
            return data.providers;
        }
        finally {
            clearTimeout(timeoutId);
        }
    }
}
exports.CLVRBRIDGE = CLVRBRIDGE;
