import { authConfig } from '@/config/auth.config';
import { SendResponse } from '@/utils/response.utils';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface DecodedToken {
  userId: string | number;
}

export class AuthMiddleware{

    static authenticatedUser(req: Request, res: Response, next: NextFunction){
        const accessToken = req.cookies.accessToken

        if(!accessToken){
            return SendResponse.unauthorized(res, null)
        }

        try {
            const decodedToken = jwt.verify(accessToken, authConfig.secret) as DecodedToken
            (req as any).userId = decodedToken.userId
            next()
        } catch(error){
            console.error("Authentication failed", error)
            return SendResponse.unauthorized(res, null)
        }

    }

    static refreshTokenValidation(req: Request, res: Response, next: NextFunction) {
        const refreshToken = req.cookies.refreshToken

        if(!refreshToken){
            return SendResponse.unauthorized(res, { message: "No refresh token provided" })
        }

        try {
            const decodedToken = jwt.verify(refreshToken, authConfig.refresh_secret) as DecodedToken
            (req as any).userId = decodedToken.userId;
            next();
        } catch(error){
            console.error("Authentication failed", error)
            return SendResponse.unauthorized(res, null)
        }
    }

}
