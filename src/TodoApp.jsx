import React, { useReducer } from "react";

// Estado inicial
const initialState = {
  cart: [], // Aquí guardaremos los productos agregados
};

// Reducer
function reducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": // Agregar producto al carrito
    {
      const existingItem = state.cart.find(item => item.id === action.payload.id)

      if(existingItem){
        return{
          ...state,
          cart: state.cart.map(item=>
            item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1}
            : item
          )
        }
      }else{
        return{
          cart: [...state.cart, {...action.payload, quantity: 1}]
        }
      }
     
    }

    case "REMOVE_ITEM": // Eliminar producto por id
    {
      const itemRemove = state.cart.find((e) => (e.id = action.payload));
      if (itemRemove.quantity > 1) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cart: state.cart.filter((item) => item.id !== action.payload),
        };
      }
    }
    case "CLEAR_CART":
      // Vaciar carrito
      return {
        ...state,
        cart: [],
      };
    default:
      return state;
  }
}

// Componente principal
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const products = [
    { id: 1, name: "Camiseta", price: 20 },
    { id: 2, name: "Pantalón", price: 40 },
    { id: 3, name: "Zapatillas", price: 60 },
  ];

  // Total del carrito
  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Carrito de Compras</h1>

      <h2>Productos</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}{" "}
            <button
              onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}
            >
              Agregar
            </button>
          </li>
        ))}
      </ul>

      <h2>Carrito</h2>
      {state.cart.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <ul>
          {state.cart.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price} x {item.quantity} = $
              {item.price * item.quantity}{" "}
              <button
                onClick={() =>
                  dispatch({ type: "REMOVE_ITEM", payload: item.id })
                }
              >
                -
              </button>
              <button
                onClick={() => dispatch({ type: "ADD_ITEM", payload: item })}
              >
                +
              </button>
            </li>
          ))}
        </ul>
      )}

      {state.cart.length > 0 && (
        <>
          <p>
            <strong>Total: ${total}</strong>
          </p>
          <button onClick={() => dispatch({ type: "CLEAR_CART" })}>
            Vaciar carrito
          </button>
        </>
      )}
    </div>
  );
}
