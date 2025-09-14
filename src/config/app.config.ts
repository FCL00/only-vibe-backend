import dotenv from 'dotenv'

dotenv.config()

interface Config {
    host: string
    port: number
    nodeEnv: string
}


const appConfig: Config = {
    host: process.env.APP_HOST as string,
    port: parseInt(process.env.APP_PORT as string),
    nodeEnv: process.env.NODE_ENV as string,
}

export default appConfig;