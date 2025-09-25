import BaseRouter, { RouteConfig} from "./router";
import UserController from "@/controller/user.controller";
import { ArcjectMiddleware } from "@/middleware/arcjet.middleware";

class UserRouter extends BaseRouter {

    protected routes(): RouteConfig[] {
        return [
            {
                method: "get",
                path: "/:username",
                middlewares: [
                    ArcjectMiddleware.arcjectProtection
                ],
                handler: UserController.getProfile,
            }
        ]
    }
}

export default new UserRouter().router;