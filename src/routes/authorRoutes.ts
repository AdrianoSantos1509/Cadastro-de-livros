import { Router, Request, Response } from "express";
import { AppDataSource } from "../database/data-source";
import { Author } from "../entities/Author";

const router = Router();
const authorRepository = () => AppDataSource.getRepository(Author);

// POST /authors — Cadastrar autor
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Nome e email são obrigatórios" });
    }

    const repo = authorRepository();
    const author = repo.create({ name, email });
    await repo.save(author);

    return res.status(201).json({
      id: author.id,
      name: author.name,
      email: author.email,
    });
  } catch (error: any) {
    if (error?.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Email já cadastrado" });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

// GET /authors — Listar todos os autores
router.get("/", async (_req: Request, res: Response) => {
  try {
    const authors = await authorRepository().find();
    return res.json(authors);
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

// GET /authors/:id — Buscar autor por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const author = await authorRepository().findOne({
      where: { id },
      relations: ["books"],
    });

    if (!author) {
      return res.status(404).json({ message: "Autor não encontrado" });
    }

    return res.json(author);
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

export default router;
