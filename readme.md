# Setup
1. Clone the repository
    ```
    git clone https://github.com/FCL00/reddit-clone-backend.git
    ```
2. Install dependencies
    ```
    npm install
    ```
3. Set up enviroment variables
    ```
    cp .env.sample .env.development.local
    ```
    Then edit `.env.development.local` to match your local setup. Example:
    ```
    DATABASE_URL="mysql://<username>:<password>@localhost:3306/<database name>"

    PORT=3000

    NODE_ENV=development

    JWT_SECRET=super-secret-key
    ```
4. Run MySQL database
    
    If you’re using Docker for development:
    ```
    docker-compose up -d mysql
    ```
    This will spin up a `MySQL 8.0` container with your database.
    If you already have MySQL installed, make sure the credentials in `.env.development.local` match your instance.

5. Set up Prisma

    Generate Prisma client and run migrations:

    ```
    npx prisma generate
    npx prisma migrate dev --name init
    ```
6. Run the app 

    - Development mode (with hot reload):
    ```
    npm run dev
    ```
    - Production build:
    ```
    npm run build
    npm run start
    ```
7. Run with Docker (optional)
    
    To run both backend + MySQL inside Docker:
    ```
    docker-compose up --build
    ```
    Backend available at: http://localhost:3000
    MySQL available at: `localhost:3306`

    
# Referrences:
[Nodejs Express Typescript Setup](https://blog.logrocket.com/express-typescript-node/)

[Token Based Authentication](https://medium.com/@gigi.shalamberidze2022/implementing-secure-authentication-authorization-in-express-js-with-jwt-typescript-and-prisma-087c90596889)

[Automated Testing with jest and supertest](https://medium.com/@etosin70/automated-testing-with-jest-and-supertest-in-node-js-express-typescript-953683d3f5fb)

[Unit Testing](https://medium.com/@vihangamallawaarachchi.dev/unit-testing-your-node-js-express-typescript-backend-c25761bbedc9)

[Deployment to Railway](https://medium.com/@nimsara66/how-to-deploy-a-mern-application-to-railway-app-1f075685d02c)