import jwt from 'jsonwebtoken';
import { authConfig } from '@/config/auth.config';
import { Response } from 'express';

/**
 * generate a jwt token
 * @param {string} userId string
 * @param {string} secret string
 * @param {string} expiresIn any
 * @returns {string}
 */
const generateToken = (userId: string, secret: string, expiresIn: any): string => {
  return jwt.sign({ userId }, secret, { expiresIn });
};

/**
 * Generate access token by passing userId
 * @param {string} userId string
 * @returns {string}
 */
export const generateAccessToken = (userId: string): string => {
  return generateToken(userId, authConfig.secret, authConfig.secret_expires_in);
};

/**
 * Generate refresh token by passing userId
 * @param {string} userId string
 * @returns {string}
 */
export const generateRefreshToken = (userId: string): string => {
  return generateToken(userId, authConfig.refresh_secret, authConfig.refresh_secret_expires_in);
};

/**
 * Sets a secure, HTTP-only authentication cookie on the response.
 * @param res - Express Response object to attach the cookie to.
 * @param name - Name of the cookie
 * @param token - JWT token
 * @param maxAge - cookie expirations (in ms)
 */

export const setAuthCookies = (res: Response, name: string, token: string, maxAge: number) => {
  res.cookie(name, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: maxAge,
  });
};
