import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import Login from './pages/Login'
import BulkOrder from './pages/BulkOrder'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'
import Catalogues from './pages/Catalogues'

// Layout only for now. Pages get added back one by one.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cart" element={<Cart />} />
        <Route path="bulk-quote" element={<BulkOrder />} />
        <Route path="catalogues" element={<Catalogues />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="products" element={<Products />} />
        {/* My Quotes was removed: quotations now go out on WhatsApp or email. */}
        <Route path="quotes" element={<Navigate to="/bulk-quote" replace />} />
        <Route path="*" element={null} />
      </Route>
    </Routes>
  )
}
