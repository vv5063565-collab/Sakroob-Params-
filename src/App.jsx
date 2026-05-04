import { Routes, Route } from 'react-router-dom'
import Sakroob from './components/common/Sakroob'
import ProductDetail from './components/common/productDetail'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Sakroob />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>

  )
}

export default App