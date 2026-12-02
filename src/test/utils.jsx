import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { CartProvider } from '../context/CartContext'

/** Renderiza um componente com o carrinho e o roteador, como no app real. */
export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <CartProvider>{ui}</CartProvider>
    </MemoryRouter>,
  )
}

export const produtoExemplo = {
  id: 'p1',
  nome: 'Batom Matte',
  preco: 39.9,
  descricao: 'Batom de longa duração',
  imagem: 'batom.jpg',
}
