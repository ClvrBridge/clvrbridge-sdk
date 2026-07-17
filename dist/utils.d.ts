import { ClientConfig } from './types';
export declare function validateConfig(config: ClientConfig): void;
export declare function buildHeaders(apiKey: string): Record<string, string>;
export declare function handleResponse<T>(response: Response): Promise<T>;
