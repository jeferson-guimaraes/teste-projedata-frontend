# Teste Técnico Frontend - Projedata

Este projeto corresponde ao **frontend** de um desafio técnico fullstack, desenvolvido em **React** + **TypeScript**, consumindo uma API REST construída em **Spring Boot**.
O objetivo do sistema é permitir o gerenciamento de produtos, matérias-primas e seus vínculos, além de sugerir produções com base na disponibilidade de estoque e no valor dos produtos.

---

## Tecnologias Utilizadas
- React
- Vite
- TypeScript
- React Router DOM
- Tailwind CSS
- Fetch API
- Node.js + npm
---

## Objetivo do Desafio
Construir uma aplicação frontend capaz de:
- Realizar **CRUD de Produtos**
- Realizar **CRUD de Matérias-Primas**
- Gerenciar vinculos de matérias-primas a produtos (com quantidade necessária)
- Exibir **sugestão de produção**, considerando:
- Estoque disponível de matérias-primas
- Prioridade para produtos de **maior valor**
- Consumir uma API REST desenvolvida em Java (Spring Boot)
---

## Funcionalidades do Frontend
### Produtos
- Cadastro de produtos
- Listagem de produtos
- Edição de produtos
- Exclusão de produtos
- Vínculo de matérias-primas a um produto

### Matérias-Primas
- Cadastro de matérias-primas
- Listagem
- Edição
- Exclusão

### Produção
- Sugestão automática de produção
- Cálculo baseado na disponibilidade de matéria-prima
- Ordenação por valor do produto
---

## ■ Backend
O backend está disponível em um repositório separado:
- **Repositório:** https://github.com/jeferson-guimaraes/teste-projedata-backend
- **URL padrão:** http://localhost:8080
Certifique-se de que o backend esteja em execução antes de iniciar o frontend.
---

## Como executar o projeto
```bash
# Instalar dependências
npm install
# Executar em modo desenvolvimento
npm run dev
```
O projeto estará disponível em:
```
http://localhost:5173
```
---
## Estrutura do Projeto
```
src/
├── api/            #Serviços de comunicação com o backend
├── components/     #Componentes reutilizáveis
├── pages/          #Páginas da aplicação
├── routes/         #Rotas da aplicação
├── types/          #Tipagens TypeScript (DTOs, Models)
├── utils/          #Funções e utilitários
├── App.tsx
└── main.tsx
```
---
## Observações
- Este projeto foi desenvolvido como parte de um **desafio técnico fullstack**, com foco em:
- Clareza de código
- Boas práticas de frontend
- Integração limpa com backend REST
- Organização e tipagem correta