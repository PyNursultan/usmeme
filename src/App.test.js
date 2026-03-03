import { render, screen } from '@testing-library/react';
import App from './App';
import { ProductProvider } from './context/ProductContext';

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ products: [] }),
    })
  );
});

afterEach(() => {
  jest.resetAllMocks();
});

test('renders catalog title', async () => {
  render(
    <ProductProvider>
      <App />
    </ProductProvider>
  );

  expect(screen.getByText(/product catalog/i)).toBeInTheDocument();
  expect(await screen.findByText(/products found/i)).toBeInTheDocument();
});
