import { Router, Request, Response } from "express";
import { ILike } from "typeorm";
import { AppDataSource } from "../database/data-source";
import { Book } from "../entities/Book";
import { Author } from "../entities/Author";

const router = Router();
const bookRepository = () => AppDataSource.getRepository(Book);
const authorRepository = () => AppDataSource.getRepository(Author);

// GET /books/search?title=xxx — Busca por título (desafio extra — deve vir antes de /:id)
router.get("/search", async (req: Request, res: Response) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({ message: "Parâmetro 'title' é obrigatório" });
    }

    const books = await bookRepository().find({
      where: { title: ILike(`%${title}%`) },
      relations: ["author"],
      select: {
        id: true,
        title: true,
        publicationYear: true,
        available: true,
        author: { id: true, name: true },
      },
    });

    return res.json(books);
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

// POST /books — Cadastrar livro
router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, description, publicationYear, authorId } = req.body;

    if (!title || !description || !publicationYear || !authorId) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios" });
    }

    const author = await authorRepository().findOne({ where: { id: authorId } });
    if (!author) {
      return res.status(404).json({ message: "Autor não encontrado" });
    }

    const repo = bookRepository();
    const book = repo.create({ title, description, publicationYear, authorId });
    await repo.save(book);

    return res.status(201).json({
      id: book.id,
      title: book.title,
      description: book.description,
      publicationYear: book.publicationYear,
      available: book.available,
      authorId: book.authorId,
    });
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

// GET /books — Listar todos os livros com dados do autor
router.get("/", async (_req: Request, res: Response) => {
  try {
    const books = await bookRepository().find({
      relations: ["author"],
      select: {
        id: true,
        title: true,
        publicationYear: true,
        available: true,
        author: { id: true, name: true },
      },
    });
    return res.json(books);
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

// GET /books/:id — Buscar livro por ID com dados do autor
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const book = await bookRepository().findOne({
      where: { id },
      relations: ["author"],
    });

    if (!book) {
      return res.status(404).json({ message: "Livro não encontrado" });
    }

    return res.json(book);
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

// PATCH /books/:id/availability — Atualizar disponibilidade
router.patch("/:id/availability", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { available } = req.body;

    if (typeof available !== "boolean") {
      return res.status(400).json({ message: "Campo 'available' deve ser boolean" });
    }

    const repo = bookRepository();
    const book = await repo.findOne({ where: { id } });

    if (!book) {
      return res.status(404).json({ message: "Livro não encontrado" });
    }

    book.available = available;
    await repo.save(book);

    return res.json({
      id: book.id,
      title: book.title,
      available: book.available,
    });
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

// DELETE /books/:id — Deletar livro
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const repo = bookRepository();
    const book = await repo.findOne({ where: { id } });

    if (!book) {
      return res.status(404).json({ message: "Livro não encontrado" });
    }

    await repo.remove(book);
    return res.json({ message: "Livro removido com sucesso" });
  } catch {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
});

export default router;
