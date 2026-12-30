import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import Login from './pages/Login'
import BulkOrder from './pages/BulkOrder'
import Cart from './pages/Cart'
import Quotes from './pages/Quotes'
import ProductDetail from './pages/ProductDetail'
import Catalogues from './pages/Catalogues'

// Layout only for now. Pages get added back one by one.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cart" element={<Cart />} />
        <Route path="quotes" element={<Quotes />} />
        <Route path="bulk-quote" element={<BulkOrder />} />
        <Route path="catalogues" element={<Catalogues />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="products" element={<Products />} />
        <Route path="*" element={null} />
      </Route>
    </Routes>
  )
}
