import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';

const DEFAULT_JWT_EXPIRES_IN = '7d';

export const getJwtExpiresIn = (): string =>
    process.env.JWT_EXPIRES_IN?.trim() || DEFAULT_JWT_EXPIRES_IN;

export const getJwtExpirationMilliseconds = (): number => {
    const expiresIn = getJwtExpiresIn();
    const match = /^\s*(\d+(?:\.\d+)?)\s*(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?\s*$/i.exec(expiresIn);

    if (!match) {
        throw new Error('JWT_EXPIRES_IN must be a positive number with a supported time unit');
    }

    const amount = Number(match[1]);
    const unit = (match[2] || 'ms').toLowerCase();
    const millisecondsByUnit: Record<string, number> = {
        ms: 1,
        msec: 1,
        msecs: 1,
        millisecond: 1,
        milliseconds: 1,
        s: 1000,
        sec: 1000,
        secs: 1000,
        second: 1000,
        seconds: 1000,
        m: 60_000,
        min: 60_000,
        mins: 60_000,
        minute: 60_000,
        minutes: 60_000,
        h: 3_600_000,
        hr: 3_600_000,
        hrs: 3_600_000,
        hour: 3_600_000,
        hours: 3_600_000,
        d: 86_400_000,
        day: 86_400_000,
        days: 86_400_000,
        w: 604_800_000,
        week: 604_800_000,
        weeks: 604_800_000,
        y: 31_557_600_000,
        yr: 31_557_600_000,
        yrs: 31_557_600_000,
        year: 31_557_600_000,
        years: 31_557_600_000,
    };
    const milliseconds = amount * millisecondsByUnit[unit];

    if (!Number.isFinite(milliseconds) || milliseconds <= 0) {
        throw new Error('JWT_EXPIRES_IN must resolve to a positive duration');
    }

    return milliseconds;
};

export interface TokenPayload {
    id: number;
    email: string;
    role: string;
}

export const generateToken = (id: number, email: string, role: string): string => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error('JWT_SECRET is not configured');
    }

    return jwt.sign({ id, email, role }, secret, {
        algorithm: 'HS256',
        expiresIn: getJwtExpiresIn() as SignOptions['expiresIn']
    });
};
