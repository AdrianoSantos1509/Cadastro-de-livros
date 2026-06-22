-- ============================================
-- Script de criação do banco de dados
-- Biblioteca API - MySQL
-- ============================================

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS biblioteca_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE biblioteca_db;

-- OBS: As tabelas são criadas automaticamente pelo TypeORM (synchronize: true)
-- Este script é apenas para referência da estrutura esperada.

-- Tabela de autores
CREATE TABLE IF NOT EXISTS `authors` (
  `id`        INT NOT NULL AUTO_INCREMENT,
  `name`      VARCHAR(255) NOT NULL,
  `email`     VARCHAR(255) NOT NULL UNIQUE,
  `createdAt` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabela de livros
CREATE TABLE IF NOT EXISTS `books` (
  `id`              INT NOT NULL AUTO_INCREMENT,
  `title`           VARCHAR(255) NOT NULL,
  `description`     TEXT NOT NULL,
  `publicationYear` INT NOT NULL,
  `available`       TINYINT(1) NOT NULL DEFAULT 1,
  `createdAt`       DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `authorId`        INT NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `FK_books_authors` FOREIGN KEY (`authorId`) REFERENCES `authors`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- Dados de exemplo para testes
-- ============================================

INSERT INTO `authors` (`name`, `email`) VALUES
  ('Machado de Assis', 'machado@email.com'),
  ('Clarice Lispector', 'clarice@email.com'),
  ('Jorge Amado', 'jorge@email.com');

INSERT INTO `books` (`title`, `description`, `publicationYear`, `available`, `authorId`) VALUES
  ('Dom Casmurro', 'Romance clássico da literatura brasileira', 1899, 1, 1),
  ('Memórias Póstumas de Brás Cubas', 'Obra-prima do Realismo brasileiro', 1881, 1, 1),
  ('A Hora da Estrela', 'Narrativa sobre Macabéa, imigrante nordestina no Rio de Janeiro', 1977, 1, 2),
  ('Gabriela, Cravo e Canela', 'Romance ambientado no interior da Bahia', 1958, 1, 3);
