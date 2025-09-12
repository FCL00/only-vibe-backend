import { Request, Response } from 'express';
import { authSchema } from '@/validation/auth.schema';
import { authService } from '@/service/auth.service';
import { generateAccessToken, generateRefreshToken, setAuthCookies } from '@/utils/generate.jwt.token';
import { z } from 'zod';
import { authConfig } from '@/config/auth.config';
import bcrypt from 'bcryptjs';
import { SendResponse } from '@/utils/response.utils';

export default class AuthController {
  static signIn = async (req: Request, res: Response) => {
    const { email, password } = req.body as z.infer<typeof authSchema.signIn>;
    try {
      const user = await authService.findByEmail(email);

      if (!user) {
        return res.json('Invalid Credentials');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password)
      if (!isPasswordValid) {
        return res.json('Invalid Credentials');
      }

      const accessToken = generateAccessToken(user.id);
      const refreshToken = generateRefreshToken(user.id);

      // store refresh token in the database
      await authService.storeRefreshToken(email, refreshToken);

      setAuthCookies(res, 'accessToken', accessToken, authConfig.cookie_access_token_expire_in);
      setAuthCookies(res, 'refreshToken', refreshToken, authConfig.cookie_refresh_token_expire_in);

      return SendResponse.success(res, user, "Successfully Sign-in");
    } catch (error) {
      console.error('sign-in failed:', error);
      return SendResponse.error(res, null, "Sign-in Failed")
    }
  };

  static signUp = async (req: Request, res: Response) => {
    const { username, email, password } = req.body as z.infer<typeof authSchema.signUp>;

    try {
      const existingUser = await authService.findByEmail(email)
      if(existingUser) return res.json("Email is already in use")
      
      const hashedPassword = await bcrypt.hash(password, 10)
      const newUser = authService.createUser({  username, email, password: hashedPassword })

      return SendResponse.success(res, newUser, "Successfully sign-up")
    } catch(error) {
      return SendResponse.error(res, null, "Sign-up failed")
    }

  };

  //   static signOut = async (req: Request, res: Response, next: NextFunction) => {};

  //   static refreshToken = async (req: Request, res: Response, next: NextFunction) => {};
}
