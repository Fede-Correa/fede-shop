import { useContext, useState } from "react";
import ItemCount from "./ItemCount"
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function ItemDetail( {item} ) {

  const {carrito, agregarAlCarrito} = useContext(CartContext);
  console.log(carrito)

  const [cantidad, setCantidad] = useState(1);

  const navigate = useNavigate();

    const handleRestar = () => {
        cantidad > 1 && setCantidad(cantidad -1 )
    }

    const handleSumar = () => {
       cantidad < item.stock && setCantidad(cantidad +1 )
    }
    
  return (

    <div className="container">
        <div className="producto-detalle">
            <img src={item.imagen} alt={item.titulo} />
            <div>
                <h3 className="titulo">{item.titulo}</h3>
                <p className="descripcion">{item.descripcion}</p>
                <p className="categoria">Categoría: {item.categoria}</p>
                <p className="precio">Precio: ${item.precio}</p>
                <ItemCount 
                cantidad={cantidad} 
                handleRestar={handleRestar} 
                handleSumar={handleSumar} 
                handleAgregar={() => { agregarAlCarrito(item, cantidad) }}/>
                <button onClick={() => navigate(-1)} className="enviar enviar-fix" type="submit">
                  Volver
                </button>
            </div>
        </div>
    </div>
  )
}

export default ItemDetail