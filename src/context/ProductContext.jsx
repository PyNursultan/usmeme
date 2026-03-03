import { createContext, useEffect, useState } from 'react'

export const ProductContext = createContext({
  products: [],
  loading: false,
  error: '',
  fetchProducts: () => {}
})

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchProducts = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://dummyjson.com/products')

      if (!response.ok) {
        throw new Error('Не удалось загрузить товары')
      }

      const data = await response.json()
      setProducts(Array.isArray(data.products) ? data.products : [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка загрузки')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <ProductContext.Provider value={{ products, loading, error, fetchProducts }}>
      {children}
    </ProductContext.Provider>
  )
}
