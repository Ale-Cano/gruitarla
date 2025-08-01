import { useState, useEffect } from 'react'
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { db } from './data/db'

function App() {
  const [data] = useState(db)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (guitar) => {
    const itemExists = cart.find(item => item.id === guitar.id)
    
    if(itemExists) {
      const updatedCart = cart.map(item => 
        item.id === guitar.id 
          ? {...item, quantity: item.quantity + 1} 
          : item
      )
      setCart(updatedCart)
    } else {
      setCart([...cart, {...guitar, quantity: 1}])
    }
  }

  const increaseQuantity = (id) => {
    const updatedCart = cart.map(item => 
      item.id === id 
        ? {...item, quantity: item.quantity + 1} 
        : item
    )
    setCart(updatedCart)
  }

  const decreaseQuantity = (id) => {
    const item = cart.find(item => item.id === id)
    
    if(item.quantity === 1) {
      removeFromCart(id)
    } else {
      const updatedCart = cart.map(item => 
        item.id === id 
          ? {...item, quantity: item.quantity - 1} 
          : item
      )
      setCart(updatedCart)
    }
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
  }

  return (
    <>
      <Header 
        cart={cart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
      
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar 
              key={guitar.id}
              guitar={guitar}
              addToCart={addToCart}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  )
}

export default App