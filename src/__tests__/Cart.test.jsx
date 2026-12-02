import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import Item from '../components/Item'
import Cart from '../pages/Cart'
import { renderWithProviders } from '../test/utils'

const batom = { id: 'p1', nome: 'Batom', preco: 30, descricao: '', imagem: 'b.jpg' }
const perfume = { id: 'p2', nome: 'Perfume', preco: 100, descricao: '', imagem: 'p.jpg' }

// Monta a loja com dois produtos e o carrinho na mesma tela, para testar o fluxo completo.
function Loja() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Item produto={batom} />
            <Item produto={perfume} />
            <Cart />
          </>
        }
      />
      <Route path="/checkout" element={<p>Tela de checkout</p>} />
    </Routes>
  )
}

async function adicionar(user, nome) {
  const card = screen.getByRole('heading', { name: nome }).closest('.card')
  await user.click(within(card).getByRole('button', { name: /Adicionar ao Carrinho/ }))
}

describe('Cart', () => {
  it('mostra a mensagem de carrinho vazio com link para a loja', () => {
    renderWithProviders(<Cart />)
    expect(screen.getByText(/Seu carrinho está vazio/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar à loja' })).toHaveAttribute('href', '/')
  })

  it('lista os produtos com quantidade, subtotal e total', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Loja />)

    await adicionar(user, 'Batom')
    await adicionar(user, 'Batom')
    await adicionar(user, 'Perfume')

    const linhas = screen.getAllByRole('row').slice(1)
    expect(linhas).toHaveLength(2)
    expect(within(linhas[0]).getByText('2')).toBeInTheDocument()
    expect(within(linhas[0]).getByText('R$ 60.00')).toBeInTheDocument()
    expect(within(linhas[1]).getByText('R$ 100.00')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Total: R$ 160.00' })).toBeInTheDocument()
  })

  it('remove um produto e recalcula o total', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Loja />)

    await adicionar(user, 'Batom')
    await adicionar(user, 'Perfume')
    const linhaBatom = screen.getByRole('cell', { name: 'Batom' }).closest('tr')
    await user.click(within(linhaBatom).getByRole('button', { name: 'Remover' }))

    expect(screen.queryByRole('cell', { name: 'Batom' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Total: R$ 100.00' })).toBeInTheDocument()
  })

  it('limpa o carrinho', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Loja />)

    await adicionar(user, 'Batom')
    await user.click(screen.getByRole('button', { name: 'Limpar Carrinho' }))

    expect(screen.getByText(/Seu carrinho está vazio/)).toBeInTheDocument()
  })

  it('leva para o checkout ao finalizar a compra', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Loja />)

    await adicionar(user, 'Batom')
    await user.click(screen.getByRole('button', { name: 'Finalizar Compra' }))

    expect(screen.getByText('Tela de checkout')).toBeInTheDocument()
  })
})
