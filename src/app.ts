import express, { NextFunction, Request, Response } from "express";
import { getEnvOrThrow } from "./utils/util";
import { userRouter } from "./models/user/user.routes";
import { authRouter } from "./models/auth/auth.routes";
import { courseRouter } from "./models/course/course.routes";
import { responseEnhancer } from "./middlewares/response.middlewares";
import fs from "node:fs";
import path from "node:path";
import { handleError } from "./utils/exeption";

const PORT = getEnvOrThrow("PORT");

const app = express();

app.use(express.json()); // extract json and put it inside req.body
app.use(express.urlencoded({ extended: true }));
app.use(responseEnhancer);

app.use(
  express.static(path.join(__dirname, "public"), {
    setHeaders: (res, path) => {
      res.setHeader("cache-control", `public max-age=${5}`);
    },
  })
);

const apiV = "/api/v1";
app.use(apiV + "/users", userRouter);
app.use(apiV + "/course", courseRouter);
app.use(apiV + "/auth", authRouter);

const notFoundPath = path.join(__dirname, "public", "404.html");

const NotFoundPageHTML = fs.readFileSync(notFoundPath, "utf8");

app.use((req: Request, res: Response) => {
  // Check if it's an API route
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({
      success: false,
      message: `Route ${req.method} ${req.path} not found`,
    });
  }

  const dynamicHtml = NotFoundPageHTML.replace(/{{requestedPath}}/g, req.path)
    .replace(/{{method}}/g, req.method)
    .replace(/{{timestamp}}/g, new Date().toLocaleString());

  // For static files, use the dynamic 404 template

  res.status(404).send(dynamicHtml);
});

app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  handleError(error, res);
});

app.listen(PORT, () => {
  console.log(`app runing on port ${PORT}`);
  console.log(`app runing on port ${PORT}`);
  console.log(`app runing on port ${PORT}`);
  console.log(`app runing on port ${PORT}`);
  console.log(`app runing on port ${PORT}`);
});
