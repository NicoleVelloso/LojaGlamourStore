# Glamour Store

Loja virtual desenvolvida em React, com catálogo de produtos, carrinho de compras e finalização de pedido. Os produtos são carregados do Firebase Firestore e os pedidos finalizados são gravados no banco.

## Funcionalidades

- Catálogo de produtos carregado do Firestore
- Página de detalhes do produto
- Seleção de quantidade
- Carrinho com adição e remoção de itens, total de itens e valor total
- Formulário de checkout que registra o pedido no Firestore
- Navegação entre páginas com React Router
- Layout responsivo com Bootstrap

## Tecnologias

- React 19 e Vite
- React Router
- Context API para o estado do carrinho
- Firebase Firestore
- Bootstrap 5

## Como executar

O código do projeto está na pasta `Ativnicole2`.

```bash
git clone https://github.com/NicoleVelloso/LojaGlamourStore.git
cd LojaGlamourStore/Ativnicole2
npm install
npm run dev
```

Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Estrutura

```
src/
  components/   NavBar, lista e detalhe de produtos, carrinho e contador
  pages/        carrinho e checkout
  context/      CartContext (estado global do carrinho)
  firebaseConfig.js
```

## Autora

Nicole Velloso · [LinkedIn](https://www.linkedin.com/in/nicole-v-509b85205)
