import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import authRoutes from "./routes/auth";
import flowRoutes from "./routes/flows";
import stepRoutes from "./routes/steps";
import submissionRoutes from "./routes/submissions";
import { swaggerSpec } from "./openapi";
import "./db/database"; // Initialize database

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Handle preflight requests
app.options("*", cors());

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/flows", flowRoutes);
app.use("/api/flows", stepRoutes);
app.use("/api/flows", submissionRoutes);

// OpenAPI spec and Swagger UI
app.get("/api/openapi.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// Swagger UI at /api/docs (and redirect /docs for convenience)
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "LMS online-learning-wizard API Docs",
  }),
);
app.get("/docs", (req, res) => res.redirect(302, "/api/docs"));

// 404 handler for API routes
app.use("/api/*", (req, res) => {
  res
    .status(404)
    .json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
});

// General 404 handler
app.use((req, res) => {
  res
    .status(404)
    .json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api/docs (or /docs)`);
  console.log(`OpenAPI JSON: http://localhost:${PORT}/api/openapi.json`);
});
