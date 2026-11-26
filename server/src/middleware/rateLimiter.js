import { RateLimiterMemory } from 'rate-limiter-flexible';
import { CustomError } from './errorHandler.js';
// General API rate limiter
const rateLimiter = new RateLimiterMemory({
    points: 100,
    duration: 60,
    blockDuration: 60, // Block for 60 seconds if limit exceeded
});
// Authentication rate limiter (stricter)
const authLimiter = new RateLimiterMemory({
    points: 5,
    duration: 900,
    blockDuration: 900, // Block for 15 minutes if limit exceeded
});
// API key rate limiter
const apiKeyLimiter = new RateLimiterMemory({
    points: 1000,
    duration: 60,
    blockDuration: 60, // Block for 60 seconds if limit exceeded
});
export function rateLimitMiddleware(limiter, keyExtractor) {
    return async (req, res, next) => {
        try {
            const key = keyExtractor ? keyExtractor(req) : (req.ip || 'unknown');
            await limiter.consume(key);
            next();
        }
        catch (rejRes) {
            const secs = Math.round(rejRes.msBeforeNext / 1000) || 1;
            res.set('Retry-After', String(secs));
            throw new CustomError(`Too many requests. Try again in ${secs} seconds.`, 429);
        }
    };
}
// Export different limiters for different routes
export { rateLimiter, authLimiter, apiKeyLimiter };
// Default rate limiter middleware
export const rateLimiterMiddleware = rateLimitMiddleware(rateLimiter);
export const authRateLimiterMiddleware = rateLimitMiddleware(authLimiter);
export const apiKeyRateLimiterMiddleware = rateLimitMiddleware(apiKeyLimiter, (req) => {
    const apiKey = req.headers['x-api-key'];
    return apiKey || req.ip || 'unknown';
});
