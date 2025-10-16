import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

function CartWidget() {

    const { cantidadEnCarrito } = useContext(CartContext);

  return (
  <div className="container-shop">
    <Link to="/carrito" className="menu-link">
      <ShoppingCartIcon style={{ fontSize: 35 }} />
      {cantidadEnCarrito() > 0 && (
        <span className="numerito">{cantidadEnCarrito()}</span>
      )}
    </Link>
  </div>
);

}

export default CartWidget