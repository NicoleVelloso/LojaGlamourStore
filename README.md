# Glamour Store

![Testes](https://github.com/NicoleVelloso/LojaGlamourStore/actions/workflows/testes.yml/badge.svg)

Loja virtual desenvolvida em React, com catálogo de produtos, carrinho de compras e finalização de pedido. Os produtos são carregados do Firebase Firestore e os pedidos finalizados são gravados no banco.

## Funcionalidades

- Catálogo de produtos carregado do Firestore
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
- Vitest e React Testing Library
- GitHub Actions (testes e build a cada push)

## Como executar

```bash
git clone https://github.com/NicoleVelloso/LojaGlamourStore.git
cd LojaGlamourStore
npm install
npm run dev
```

Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Testes

São 22 testes automatizados com Vitest e React Testing Library, que simulam o uso real da loja:

- **Carrinho:** adicionar produtos, somar a quantidade de um produto repetido, remover, limpar e calcular o total
- **Seleção de quantidade:** limites de estoque e quantidade mínima
- **Catálogo:** carregamento dos produtos do Firestore, lista vazia e falha de conexão
- **Checkout:** pedido gravado no Firestore com os dados certos, bloqueio com carrinho vazio e aviso em caso de erro

O Firebase é simulado nos testes (mock), então eles rodam sem acessar o banco real.

```bash
npm test
```

## Estrutura

```
src/
  components/   NavBar, lista de produtos, carrinho e contador
  pages/        carrinho e checkout
  context/      CartContext (estado global do carrinho)
  firebaseConfig.js
  __tests__/    testes automatizados
```

## Autora

Nicole Velloso · [LinkedIn](https://www.linkedin.com/in/nicole-v-509b85205)
