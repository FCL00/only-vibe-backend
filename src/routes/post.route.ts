import BaseRouter, { RouteConfig } from "./router";
import PostController from "@/controller/post.controller";
import { postSchema } from "@/validation/post.schema";
import { ValidationMiddleware } from "@/middleware/validation.middleware";
import { upload } from "@/middleware/uploads.middleware";

class PostRouter extends BaseRouter {
    protected routes(): RouteConfig[] {
        return [
            {
                method: "post",
                path: "/create-post",
                middlewares: [
                    ValidationMiddleware.validateBody(postSchema),
                    upload.fields([
                        { name: "image", maxCount: 1},
                        { name: "video", maxCount: 1}
                    ])
                ],
                handler: PostController.createPost
            }
        ]
    }
}

export default new PostRouter().router;