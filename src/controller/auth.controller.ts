import { Request, Response, NextFunction } from 'express';
import { authSchema } from '@/validation/auth.schema';
import { authService } from '@/service/auth.service';
import { generateAccessToken, generateRefreshToken, setAuthCookies } from '@/utils/generate.jwt.token';
import { isPasswordValid } from '@/utils/global.utils';
import { z } from 'zod';
import { authConfig } from '@/config/auth.config';

export default class AuthController {
  static signIn = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body as z.infer<typeof authSchema.signIn>;
    try {
      const user = await authService.findByEmail(email);

      if (!user) {
        return res.json('Invalid Credentials');
      }

      if (!isPasswordValid(password, user.password)) {
        return res.json('Invalid Credentials');
      }

      const accessToken = generateAccessToken(user.id);
      const refreshToken = generateRefreshToken(user.id);

      // store refresh token in the database
      await authService.storeRefreshToken(email, refreshToken);

      setAuthCookies(res, 'accessToken', accessToken, authConfig.cookie_access_token_expire_in);
      setAuthCookies(res, 'refreshToken', refreshToken, authConfig.cookie_refresh_token_expire_in);

      // return success message
      return res.json({ id: user.id, username: user.username, email: user.email });
    } catch (error) {
      console.error('Failed to signIn');
      next(error);
    }
  };

  // static signUp = async (req: Request, res: Response, next: NextFunction) => {
   
  // };

  //   static signOut = async (req: Request, res: Response, next: NextFunction) => {};

  //   static refreshToken = async (req: Request, res: Response, next: NextFunction) => {};
}
