import { Request, Response } from 'express';
import { authSchema } from '@/validation/auth.schema';
import { authService } from '@/service/auth.service';
import { generateAccessToken, generateRefreshToken, setAuthCookies } from '@/utils/generate.jwt.token';
import { z } from 'zod';
import { authConfig } from '@/config/auth.config';
import bcrypt from 'bcryptjs';
import { SendResponse } from '@/utils/response.utils';
import { sendWelcomeEmail } from '@/email/email.handler';

export default class AuthController {
  static signIn = async (req: Request, res: Response) => {
    const { email, password } = req.body as z.infer<typeof authSchema.signIn>;
    try {
      const user = await authService.findByEmail(email);

      if (!user) {
        return SendResponse.error(res, null, "Invalid Credentials");
      }

      const isPasswordValid = await bcrypt.compare(password, user.password)
      if (!isPasswordValid) {
        return SendResponse.error(res, null, "Invalid Credentials");
      }

      const accessToken = generateAccessToken(user.id);
      const refreshToken = generateRefreshToken(user.id);

      // store refresh token in the database
      await authService.setRefreshToken(user.id, refreshToken);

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
      if(existingUser) return SendResponse.error(res, null, "Email is already in use")
      
      const hashedPassword = await bcrypt.hash(password, 10)
      const newUser = await authService.createUser({  username, email, password: hashedPassword })
      await sendWelcomeEmail(email, username)

      return SendResponse.success(res, newUser, "Successfully sign-up")
    } catch(error) {
      console.error("Sign-up failed: ", error)
      return SendResponse.error(res, null, "Sign-up failed")
    }

  };

  static signOut = async (req: Request, res: Response) => {
    try{ 
      const userId = (req as any).user?.userId as string
      
      if(userId){
        await authService.setRefreshToken(userId, null)
      }

      res.clearCookie("accessToken")
      res.clearCookie('refreshToken')
      return SendResponse.success(res, null, "Succesfully Sign-out")

    } catch(error){
      console.error("Sign-out failed: ", error)
      return SendResponse.error(res, null, "Sign-out failed")
    }
  };

  static refreshToken = async (req: Request, res: Response) => {
    try{ 
      const userId = (req as any).userId;
      const refreshToken = req.cookies.refreshToken;

      const user = await authService.findById(userId)

      if(!user || !user.refreshToken){
        return SendResponse.unauthorized(res, { message: 'Refresh token is not found' })
      }

      if(user.refreshToken !== refreshToken){
        return SendResponse.unauthorized(res, { message: 'Invalid refresh token'})
      }

      generateAccessToken(userId)

      return SendResponse.success(res, user, "Access token refreshed successfully")

    } catch(error){
      console.error('Refresh token failed: ', error)
      return SendResponse.error(res, null, "Failed to refresh token")

    }
  };
}
