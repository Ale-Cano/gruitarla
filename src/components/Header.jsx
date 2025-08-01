import { useMemo } from "react"

export default function Header({ 
  cart, 
  increaseQuantity, 
  decreaseQuantity, 
  removeFromCart, 
  clearCart 
}) {
  const { totalItems, totalPrice } = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    return { totalItems, totalPrice }
  }, [cart])

  return (
    <header className="py-5 header">
      <div className="container-xl">
        <div className="row justify-content-center justify-content-md-between">
          <div className="col-8 col-md-3">
            <a href="index.html">
              <img
                className="img-fluid"
                src="/img/logo.svg"
                alt="imagen logo"
              />
            </a>
          </div>
          <nav className="col-md-6 a mt-5 d-flex align-items-start justify-content-end">
            <div className="carrito position-relative">
              <img
                className="img-fluid"
                src="/img/carrito.png"
                alt="imagen carrito"
              />
              {totalItems > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge bg-danger rounded-circle">
                  {totalItems}
                </span>
              )}

              <div id="carrito" className="bg-white p-3 position-absolute mt-2 end-0 w-100" style={{ zIndex: 1000 }}>
                {cart.length === 0 ? (
                  <p className="text-center">El carrito está vacío</p>
                ) : (
                  <>
                    <table className="w-100 table">
                      <thead>
                        <tr>
                          <th>Imagen</th>
                          <th>Nombre</th>
                          <th>Precio</th>
                          <th>Cantidad</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <img
                                className="img-fluid"
                                src={`/img/${item.image}.jpg`}
                                alt={`imagen ${item.name}`}
                                style={{ width: '50px' }}
                              />
                            </td>
                            <td>{item.name}</td>
                            <td className="fw-bold">${item.price}</td>
                            <td className="d-flex align-items-center gap-2">
                              <button 
                                type="button" 
                                className="btn btn-dark btn-sm"
                                onClick={() => decreaseQuantity(item.id)}
                              >
                                -
                              </button>
                              {item.quantity}
                              <button 
                                type="button" 
                                className="btn btn-dark btn-sm"
                                onClick={() => increaseQuantity(item.id)}
                              >
                                +
                              </button>
                            </td>
                            <td>
                              <button 
                                className="btn btn-danger btn-sm" 
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                              >
                                X
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <p className="text-end">
                      Total a pagar: <span className="fw-bold">${totalPrice}</span>
                    </p>
                    <button 
                      className="btn btn-dark w-100 mt-3 p-2"
                      onClick={clearCart}
                    >
                      Vaciar Carrito
                    </button>
                  </>
                )}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}