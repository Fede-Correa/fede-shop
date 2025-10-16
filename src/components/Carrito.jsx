import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from 'react-router-dom';

function Carrito() {

    const { carrito, precioTotal, vaciarCarrito, eliminarProducto } = useContext(CartContext);

    const handleVaciar = () => {
        vaciarCarrito();
    };   

    const handleProdVaciar = (id) => {
        eliminarProducto(id);
    };

  return (
    <div className='container container-fix carrito-fix'>
        <h1 className='main-title'>Carrito</h1>

        {
            carrito.map((prod) => (
                <div key={prod.id} className='navbar-prod'>
                    <h3 className=''>{prod.titulo}</h3>
                    <p>Precio unit: ${prod.precio}</p>
                    <p>Precio total: ${prod.precio * prod.cantidad}</p>
                    <p>Cantidad: {prod.cantidad}</p>
                    <DeleteIcon className='pointer' onClick={() => handleProdVaciar(prod.id)} />
                </div>
            ))
        }
        {
            carrito.length > 0 ?
            <div className='container-shop-btn'>
                <h2>Precio total: ${precioTotal()}</h2>
                <button className='enviar' onClick={handleVaciar}>Vaciar</button>
                <Link to="/checkout" className='enviar'>Finalizar compra</Link>
            </div> :
                <h2>El carrito está vacío.</h2>
        }
    </div>
  )
}

export default Carrito