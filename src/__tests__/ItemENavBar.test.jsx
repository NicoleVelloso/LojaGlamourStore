import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Item from '../components/Item'
import NavBar from '../components/NavBar'
import { produtoExemplo, renderWithProviders } from '../test/utils'

describe('Item', () => {
  it('mostra nome, descrição, preço e imagem do produto', () => {
    renderWithProviders(<Item produto={produtoExemplo} />)

    expect(screen.getByRole('heading', { name: 'Batom Matte' })).toBeInTheDocument()
    expect(screen.getByText('Batom de longa duração')).toBeInTheDocument()
    expect(screen.getByText('R$ 39.90')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Batom Matte' })).toHaveAttribute('src', 'batom.jpg')
  })
})

describe('Item + NavBar', () => {
  it('atualiza o contador do carrinho ao adicionar um produto', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <>
        <NavBar />
        <Item produto={produtoExemplo} />
      </>,
    )

    expect(screen.getByRole('link', { name: /Carrinho \(0\)/ })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Adicionar ao Carrinho/ }))
    await user.click(screen.getByRole('button', { name: /Adicionar ao Carrinho/ }))

    expect(screen.getByRole('link', { name: /Carrinho \(2\)/ })).toBeInTheDocument()
  })
})
