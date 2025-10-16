import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useForm } from "react-hook-form";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { Link } from "react-router-dom";

function Checkout() {
  const [pedidoId, setPedidoId] = useState("");

  const { carrito, precioTotal, vaciarCarrito } = useContext(CartContext);

  const { register, handleSubmit } = useForm();

  const comprar = (data) => {
    const pedido = {
      cliente: data,
      productos: carrito,
      total: precioTotal(),
    };
    console.log(pedido);

    const pedidosRef = collection(db, "pedidos");

    addDoc(pedidosRef, pedido).then((doc) => {
      setPedidoId(doc.id);
      vaciarCarrito();
    });
  };

  if (pedidoId) {
    return (
      <div className="container">
        <h1 className="main-title">Muchas gracias por tu compra.</h1>
        <p>Tú número de pedido es {pedidoId}</p>
      </div>
    );
  }

  return (
    <div className="form-container container-fix">
      <form className="form" onSubmit={handleSubmit(comprar)}>
      <h1 className="main-title">Finalizar compra</h1>
        <div className="inputForm">
          <input
            className="input"
            type="text"
            placeholder="Ingresa tu nombre"
            {...register("nombre")}
          />
        </div>
        <div className="inputForm">
          <input
            className="input"
            type="email"
            placeholder="Ingresa tu e-mail"
            {...register("email")}
          />
        </div>
        <div className="inputForm">
          <input
            className="input"
            type="phone"
            placeholder="Ingresa tu teléfono"
            {...register("telefono")}
          />
        </div>

        <button className="enviar" type="submit">
          Comprar
        </button>
        <Link to="/carrito" className="enviar" type="submit">
          Volver
        </Link>
      </form>
    </div>
  );
}

export default Checkout;
