import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import ItemCount from '../components/ItemCount'

describe('ItemCount', () => {
  it('aumenta e diminui a quantidade e envia o valor escolhido', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<ItemCount stock={5} initial={1} onAdd={onAdd} />)

    await user.click(screen.getByRole('button', { name: '+' }))
    await user.click(screen.getByRole('button', { name: '+' }))
    await user.click(screen.getByRole('button', { name: '-' }))
    expect(screen.getByText('2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Adicionar' }))
    expect(onAdd).toHaveBeenCalledWith(2)
  })

  it('não passa do estoque nem fica abaixo de 1', async () => {
    const user = userEvent.setup()
    render(<ItemCount stock={2} initial={1} onAdd={() => {}} />)

    expect(screen.getByRole('button', { name: '-' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: '+' }))
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '+' })).toBeDisabled()
  })

  it('bloqueia a compra quando não há estoque', () => {
    render(<ItemCount stock={0} initial={1} onAdd={() => {}} />)
    expect(screen.getByRole('button', { name: 'Sem estoque' })).toBeDisabled()
  })
})
