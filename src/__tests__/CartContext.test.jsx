import { act, renderHook } from '@testing-library/react'
import { CartProvider, useCart } from '../context/CartContext'

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>

const batom = { id: 'p1', nome: 'Batom', preco: 30, quantidade: 1 }
const perfume = { id: 'p2', nome: 'Perfume', preco: 100, quantidade: 1 }

describe('CartContext', () => {
  it('começa com o carrinho vazio', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    expect(result.current.cart).toEqual([])
    expect(result.current.totalItems()).toBe(0)
    expect(result.current.totalPrice()).toBe(0)
  })

  it('adiciona produtos e calcula itens e valor total', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addToCart(batom))
    act(() => result.current.addToCart(perfume))

    expect(result.current.cart).toHaveLength(2)
    expect(result.current.totalItems()).toBe(2)
    expect(result.current.totalPrice()).toBe(130)
  })

  it('aumenta a quantidade quando o mesmo produto é adicionado de novo', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addToCart(batom))
    act(() => result.current.addToCart(batom))

    expect(result.current.cart).toHaveLength(1)
    expect(result.current.cart[0].quantidade).toBe(2)
    expect(result.current.totalItems()).toBe(2)
    expect(result.current.totalPrice()).toBe(60)
  })

  it('remove um produto pelo id', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addToCart(batom))
    act(() => result.current.addToCart(perfume))
    act(() => result.current.removeFromCart('p1'))

    expect(result.current.cart.map((p) => p.id)).toEqual(['p2'])
    expect(result.current.totalPrice()).toBe(100)
  })

  it('esvazia o carrinho', () => {
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addToCart(batom))
    act(() => result.current.clearCart())

    expect(result.current.cart).toEqual([])
  })
})
