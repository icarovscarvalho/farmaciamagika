# API de Controle de Estoque de Medicamentos

API desenvolvida em **Node.js** utilizando o padrão **CRUD**, com o objetivo de gerenciar o estoque de medicamentos de uso pessoal do usuário.  
O sistema funciona como um **controle de mini farmácia**, permitindo cadastrar, consultar, atualizar e excluir medicamentos armazenados.

---

## Objetivo do Projeto

Criar uma API RESTful para consolidar conhecimentos em backend, organização de código e comunicação com banco de dados NoSQL, simulando um cenário real de controle de estoque.

---

## Tecnologias Utilizadas

- Node.js
- Fastify
- MongoDB
- Mongoose
- TypeScript

---

## Arquitetura

O projeto foi estruturado seguindo uma **arquitetura em camadas**, separando responsabilidades para facilitar manutenção, escalabilidade e testes.

- **Routes**: definição das rotas da aplicação
- **Controllers**: tratamento das requisições e respostas HTTP
- **Services**: regras de negócio
- **Models**: definição dos schemas do MongoDB

---

##  Funcionalidades

-  **GET** — Listar medicamentos cadastrados no banco de dados  
-  **POST** — Cadastrar novos medicamentos  
-  **PATCH** — Atualizar informações de um medicamento  
-  **DELETE** — Remover medicamentos do sistema  

---

## Endpoints Principais

| Método | Rota        | Descrição                          |
|-------|-------------|------------------------------------|
| GET   | `/medicine` | Lista todos os medicamentos        |
| POST  | `/medicine` | Cadastra um novo medicamento       |
| PATCH | `/medicine` | Atualiza um medicamento existente  |
| DELETE| `/medicine` | Remove um medicamento              |

---

## Aprendizados

Durante o desenvolvimento deste projeto, foram consolidados os seguintes conhecimentos:

- Estruturação de uma **API RESTful** com Node.js
- Uso do **Fastify** para criação de rotas e controle de requisições
- Aplicação do padrão **CRUD**
- Modelagem de dados com **MongoDB e Mongoose**
- Separação de responsabilidades utilizando **Controller e Service**
- Boas práticas de organização de pastas e código
- Integração entre backend e banco de dados NoSQL
- Uso de **TypeScript** para maior segurança e legibilidade do código

---

## Como Executar o Projeto

```bash
# Instalar as dependências
npm install

# Rodar o servidor em ambiente de desenvolvimento
npm run dev
