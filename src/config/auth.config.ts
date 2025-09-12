export const authConfig = {
    secret: process.env.JWT_SECRET as string as string,
    secret_expires_in: process.env.JWT_SECRET_EXPIRES_IN as string,
    refresh_secret: process.env.JWT_REFRESH_TOKEN as string,
    refresh_secret_expires_in: process.env.JWT_REFRESH_SECRET_EXPIRES_IN as string,
    cookie_access_token_expire_in: 15 * 60 * 1000,
    cookie_refresh_token_expire_in: 24 * 60 * 60 * 1000,
}
