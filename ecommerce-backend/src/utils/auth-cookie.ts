import { getJwtExpirationMilliseconds } from './jwt.js';

type CookieSameSite = 'strict' | 'lax' | 'none';

const getBaseCookieOptions = () => {
    const configuredSameSite = process.env.AUTH_COOKIE_SAME_SITE?.toLowerCase();
    const sameSite: CookieSameSite =
        configuredSameSite === 'strict' ||
        configuredSameSite === 'lax' ||
        configuredSameSite === 'none'
            ? configuredSameSite
            : process.env.NODE_ENV === 'production'
                ? 'none'
                : 'lax';
    const domain = process.env.AUTH_COOKIE_DOMAIN?.trim();

    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production' || sameSite === 'none',
        sameSite,
        path: '/',
        ...(domain ? { domain } : {}),
    };
};

export const getAuthCookieOptions = () => ({
    ...getBaseCookieOptions(),
    maxAge: getJwtExpirationMilliseconds(),
});

export const getAuthCookieClearOptions = () => getBaseCookieOptions();
