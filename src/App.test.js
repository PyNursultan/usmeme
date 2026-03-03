import { render, screen } from '@testing-library/react'
import App from './App'
import { ProductProvider } from './context/ProductContext'

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ products: [] })
    })
  )
})

afterEach(() => {
  jest.resetAllMocks()
})

test('renders catalog title', async () => {
  render(
    <ProductProvider>
      <App />
    </ProductProvider>
  )

  expect(screen.getByText(/каталог товаров/i)).toBeInTheDocument()
  expect(await screen.findByText(/найдено/i)).toBeInTheDocument()
})
