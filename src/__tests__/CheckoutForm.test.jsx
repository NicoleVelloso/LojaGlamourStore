import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { beforeEach, vi } from 'vitest'
import Item from '../components/Item'
import CheckoutForm from '../pages/CheckoutForm'
import { renderWithProviders } from '../test/utils'

vi.mock('../firebaseConfig', () => ({ db: {} }))
vi.mock('firebase/firestore', () => ({
  addDoc: vi.fn(),
  collection: vi.fn(() => 'orders-ref'),
  serverTimestamp: vi.fn(() => 'agora'),
}))

const { addDoc } = await import('firebase/firestore')

const batom = { id: 'p1', nome: 'Batom', preco: 30, descricao: '', imagem: 'b.jpg' }

function Checkout() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Item produto={batom} />
            <CheckoutForm />
          </>
        }
      />
      <Route path="/cart" element={<p>Tela do carrinho</p>} />
    </Routes>
  )
}

async function preencher(user) {
  await user.type(screen.getByLabelText('Nome completo'), 'Maria Silva')
  await user.type(screen.getByLabelText('Email'), 'maria@exemplo.com')
  await user.type(screen.getByLabelText('Telefone'), '21999999999')
}

describe('CheckoutForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('grava o pedido no Firestore e mostra o ID', async () => {
    const user = userEvent.setup()
    addDoc.mockResolvedValue({ id: 'pedido-123' })
    renderWithProviders(<Checkout />)

    await user.click(screen.getByRole('button', { name: /Adicionar ao Carrinho/ }))
    await user.click(screen.getByRole('button', { name: /Adicionar ao Carrinho/ }))
    expect(screen.getByText(/Total:/)).toHaveTextContent('R$ 60.00')

    await preencher(user)
    await user.click(screen.getByRole('button', { name: 'Confirmar compra' }))

    expect(await screen.findByText('pedido-123')).toBeInTheDocument()
    expect(addDoc).toHaveBeenCalledWith('orders-ref', {
      buyer: { nome: 'Maria Silva', email: 'maria@exemplo.com', telefone: '21999999999' },
      items: [{ id: 'p1', nome: 'Batom', preco: 30, quantidade: 2 }],
      total: 60,
      createdAt: 'agora',
    })
  })

  it('não envia o pedido com o carrinho vazio', async () => {
    const user = userEvent.setup()
    const alerta = vi.spyOn(window, 'alert').mockImplementation(() => {})
    renderWithProviders(<CheckoutForm />)

    await preencher(user)
    await user.click(screen.getByRole('button', { name: 'Confirmar compra' }))

    expect(alerta).toHaveBeenCalledWith('Carrinho vazio')
    expect(addDoc).not.toHaveBeenCalled()
    alerta.mockRestore()
  })

  it('avisa o usuário quando o pedido falha e mantém o carrinho', async () => {
    const user = userEvent.setup()
    const alerta = vi.spyOn(window, 'alert').mockImplementation(() => {})
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {})
    addDoc.mockRejectedValue(new Error('falha de rede'))
    renderWithProviders(<Checkout />)

    await user.click(screen.getByRole('button', { name: /Adicionar ao Carrinho/ }))
    await preencher(user)
    await user.click(screen.getByRole('button', { name: 'Confirmar compra' }))

    expect(alerta).toHaveBeenCalled()
    // O total continua na tela: o carrinho não foi esvaziado
    expect(screen.getByText(/Total:/)).toHaveTextContent('R$ 30.00')
    expect(screen.getByRole('button', { name: 'Confirmar compra' })).toBeEnabled()
    alerta.mockRestore()
    erro.mockRestore()
  })

  it('volta para o carrinho', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Checkout />)

    await user.click(screen.getByRole('button', { name: 'Voltar ao Carrinho' }))
    expect(screen.getByText('Tela do carrinho')).toBeInTheDocument()
  })
})
