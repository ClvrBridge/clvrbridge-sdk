"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateConfig = validateConfig;
exports.buildHeaders = buildHeaders;
exports.handleResponse = handleResponse;
function validateConfig(config) {
    if (!config.apiKey) {
        throw new Error('[CLVRBRIDGE] API key is required. Get yours at clvrbridge.com');
    }
    if (!config.apiKey.startsWith('clvr_')) {
        throw new Error('[CLVRBRIDGE] Invalid API key format. Should start with "clvr_"');
    }
}
function buildHeaders(apiKey) {
    return {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
    };
}
async function handleResponse(response) {
    if (!response.ok) {
        const errorBody = await response.text().catch(() => 'Unknown error');
        if (response.status === 401) {
            throw new Error('[CLVRBRIDGE] Invalid API key. Check your key at clvrbridge.com');
        }
        if (response.status === 429) {
            throw new Error('[CLVRBRIDGE] Volume limit reached. Upgrade your plan at clvrbridge.com');
        }
        if (response.status === 503) {
            throw new Error('[CLVRBRIDGE] No quotes available. Check your provider configuration.');
        }
        throw new Error(`[CLVRBRIDGE] API error ${response.status}: ${errorBody.substring(0, 200)}`);
    }
    return response.json();
}
