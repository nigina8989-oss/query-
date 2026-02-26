import React from 'react'
import Layout from './pages/Layout'
import Products from './pages/Products'
import { Route, Routes } from 'react-router-dom'
import { Create } from './pages/Create'
import MoreInfo from './pages/MoreInfo'
import { Update } from './pages/Update'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Products />} />
          <Route path="/create" element={<Create />} />
           <Route path="/products/:id" element={<MoreInfo />} />
           <Route path="/update/:id" element={<Update />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
