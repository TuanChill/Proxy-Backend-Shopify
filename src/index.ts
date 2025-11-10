import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import shopifyProxyRoutes from "./routes/shopifyProxy";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', shopifyProxyRoutes);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Shopify GraphQL Proxy Server",
    endpoints: {
      admin: "POST /admin/api/{version}/graphql.json",
      storefront: "POST /api/{version}/graphql.json"
    },
    example: {
      admin: "POST http://localhost:3000/admin/api/2025-10/graphql.json",
      storefront: "POST http://localhost:3000/api/2025-10/graphql.json"
    }
  });
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
  console.log(`[server]: Admin API: POST /admin/api/{version}/graphql.json`);
  console.log(`[server]: Storefront API: POST /api/{version}/graphql.json`);
  console.log(`[server]: Example: http://localhost:${port}/admin/api/2025-10/graphql.json`);
});

