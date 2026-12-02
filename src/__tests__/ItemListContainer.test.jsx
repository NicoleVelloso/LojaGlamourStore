import { screen } from '@testing-library/react'
import { beforeEach, vi } from 'vitest'
import ItemListContainer from '../components/ItemListContainer'
import { renderWithProviders } from '../test/utils'

// O Firebase é substituído por versões falsas: os testes não acessam o banco real.
vi.mock('../firebaseConfig', () => ({ db: {} }))
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(() => 'products-ref'),
  getDocs: vi.fn(),
}))

const { getDocs, collection } = await import('firebase/firestore')

function snapshot(produtos) {
  return { docs: produtos.map(({ id, ...data }) => ({ id, data: () => data })) }
}

describe('ItemListContainer', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('mostra o carregamento e depois os produtos do Firestore', async () => {
    getDocs.mockResolvedValue(
      snapshot([
        { id: 'p1', nome: 'Batom', preco: 30, descricao: 'Vermelho', imagem: 'b.jpg' },
        { id: 'p2', nome: 'Perfume', preco: 100, descricao: 'Floral', imagem: 'p.jpg' },
      ]),
    )

    renderWithProviders(<ItemListContainer />)

    expect(screen.getByText('Carregando produtos...')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Batom' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Perfume' })).toBeInTheDocument()
    expect(collection).toHaveBeenCalledWith({}, 'products')
  })

  it('avisa quando não há produtos', async () => {
    getDocs.mockResolvedValue(snapshot([]))
    renderWithProviders(<ItemListContainer />)
    expect(await screen.findByText('Nenhum produto encontrado.')).toBeInTheDocument()
  })

  it('não quebra a tela quando o Firestore falha', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {})
    getDocs.mockRejectedValue(new Error('sem conexão'))

    renderWithProviders(<ItemListContainer />)

    expect(await screen.findByText('Nenhum produto encontrado.')).toBeInTheDocument()
    expect(erro).toHaveBeenCalled()
    erro.mockRestore()
  })
})
