import { DataSource } from "typeorm";
import { Author } from "../entities/Author";
import { Book } from "../entities/Book";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "senac",
  database: process.env.DB_NAME || "biblioteca_db",
  entities: [Author, Book],
  synchronize: true, // cria as tabelas automaticamente (dev only)
  logging: false,
});
