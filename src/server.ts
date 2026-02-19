import { Elysia } from "elysia";
import { autoload } from "elysia-autoload";
import { config } from "./config.ts";

export const app = new Elysia().use(autoload()).get("/", "Hello World");

export type ElysiaApp = typeof app;
