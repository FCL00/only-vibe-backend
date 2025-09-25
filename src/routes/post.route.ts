import BaseRouter, { RouteConfig } from "./router";
import PostController from "@/controller/post.controller";
import { postSchema } from "@/validation/post.schema";
import { ValidationMiddleware } from "@/middleware/validation.middleware";
import { AuthMiddleware } from "@/middleware/auth.middleware";
import { upload } from "@/middleware/uploads.middleware";
import { ArcjectMiddleware } from "@/middleware/arcjet.middleware";

class PostRouter extends BaseRouter {
    protected routes(): RouteConfig[] {
        return [
            {
                method: "post",
                path: "/",
                middlewares: [
                    
                ],
                handler: PostController.fetchPosts
            },
            {
                method: "get",
                path: "/:postId",
                middlewares: [
                    
                ],
                handler: PostController.getPostById
            },
            {
                method: "put",
                path: "/:postId",
                middlewares: [
                    upload.single("file"),
                    AuthMiddleware.authenticatedUser,
                    ArcjectMiddleware.arcjectProtection,
                    ValidationMiddleware.validateBody(postSchema)
                ],
                handler: PostController.updatePost
            },
            {
                method: "patch",
                path: "/:postId",
                middlewares: [
                    upload.single("file"),
                    AuthMiddleware.authenticatedUser,
                    ArcjectMiddleware.arcjectProtection,
                    ValidationMiddleware.validateBody(postSchema)
                ],
                handler: PostController.updatePost
            },
            {
                method: "delete",
                path: "/:postId",
                middlewares: [
                    AuthMiddleware.authenticatedUser,
                    ArcjectMiddleware.arcjectProtection,
                ],
                handler: PostController.deletePost
            },
            {
                method: "post",
                path: "/create-post",
                middlewares: [
                    upload.single("file"),
                    AuthMiddleware.authenticatedUser,
                    ArcjectMiddleware.arcjectProtection,
                    ValidationMiddleware.validateBody(postSchema)
                ],
                handler: PostController.createPost
            }
        ]
    }
}

export default new PostRouter().router;