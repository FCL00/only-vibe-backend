import { Request, Response } from 'express';
import { SendResponse } from '@/utils/response.utils';
import { UserService } from '@/service/user.service';

export default class UserController {
  static getUser = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId as string;
      const user = await UserService.findById(userId);

      if (!user) {
        return SendResponse.notFound(res, null);
      }

      return SendResponse.success(res, user, 'Successfully found the user');
    } catch (error) {
      console.error('failed to find user:', error);
      return SendResponse.error(res, null, 'Failed to find user');
    }
  };

  static getProfile = async (req: Request, res: Response) => {
    try {
      const username = req.params.username as string;
      const user = await UserService.findUserByName(username);

      if (!user) {
        return SendResponse.notFound(res, null);
      }

      return SendResponse.success(res, user, 'Successfully found the user');
    } catch (error) {
      console.error('failed to find user:', error);
      return SendResponse.error(res, null, 'Failed to find user');
    }
  };
}
