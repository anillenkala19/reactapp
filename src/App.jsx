import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Router from "./Components/Router"
import Home from "./Components/Home"
import About from "./Components/About"
import Products from "./Components/Products"
import Contact from "./Components/Contact"
import Error from "./Components/Error"
import Footer from "./Components/Footer"
import Display from "./Components/Display"
import Cart from "./Components/Cart"
import { useEffect, useState } from "react"




function App() {

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem('cart')) || [];
  });
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart])

  return (
    <>
      <BrowserRouter>
        <Router />
        <Routes>
          {/* <Route path="/" element={<Navigate to="/home" replace />} /> */}
           <Route path="/" element={<Home/>} />
          <Route path="/home" element=
            {<>
              <Home />
              <Footer />
            </>
            } />
          <Route path="/" elements={
            <Home />

          } />

          <Route path="/about" element=
            {<>
              <About />
              <Footer />
            </>
            } />
          <Route path="/products" element={<Products />}>
            <Route index element={<><Display cart={cart} setCart={setCart} /><Footer /></>} />
            <Route path=":c" element={<Display cart={cart} setCart={setCart} />} />
          </Route>
          <Route path="/contacts" element=
            {
              <>
                <Contact />
                <Footer />
              </>
            } />
          <Route path="*" element={<><Error /></>} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App



